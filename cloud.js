
// =====================================================================
// cloud.js – Firebase Authentication + Cloud Firestore
// =====================================================================

const cfg = window.RF_FIREBASE || {};
const V = "10.12.2";

const VI = {
  "auth/invalid-email": "Gmail không hợp lệ.",
  "auth/email-already-in-use": "Gmail này đã được đăng ký.",
  "auth/weak-password": "Mật khẩu quá yếu, hãy dùng ít nhất 8 ký tự.",
  "auth/invalid-credential": "Bạn nhập sai Gmail hoặc mật khẩu.",
  "auth/wrong-password": "Bạn nhập sai Gmail hoặc mật khẩu.",
  "auth/user-not-found": "Bạn nhập sai Gmail hoặc mật khẩu.",
  "auth/too-many-requests": "Bạn thử quá nhiều lần, hãy đợi một lúc.",
  "auth/network-request-failed": "Không kết nối được mạng.",
  "auth/user-disabled": "Tài khoản này đã bị khóa.",
  "auth/credential-already-in-use": "Gmail này đã được đăng ký.",
  "auth/admin-restricted-operation": "Bạn chưa bật đăng nhập ẩn danh trong Firebase.",
  "auth/operation-not-allowed": "Bạn chưa bật phương thức đăng nhập này trong Firebase.",
  "auth/unauthorized-domain": "Tên miền chưa được thêm vào Firebase Authorized domains.",
  "auth/invalid-api-key": "apiKey trong firebase-config.js bị sai.",
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "apiKey trong firebase-config.js bị sai.",
  "auth/configuration-not-found": "Bạn chưa bật Authentication trong Firebase.",
  "auth/internal-error": "Máy chủ Firebase báo lỗi, hãy kiểm tra cấu hình.",
  "permission-denied": "Máy chủ từ chối thao tác. Hãy kiểm tra Firestore Rules."
};

const fail = e => {
  const m = new Error(VI[e && e.code] || "Có lỗi, hãy thử lại.");
  m.code = e && e.code;
  return m;
};

(async () => {
  if (!cfg.apiKey || !cfg.projectId) return;

  try {
    const [{ initializeApp }, A, S] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
    ]);

    const app = initializeApp(cfg);
    const auth = A.getAuth(app);
    const db = S.getFirestore(app);

    await A.setPersistence(auth, A.browserLocalPersistence);

    const uref = u => S.doc(db, "users", u.uid);

    let regName = "";
    let timer = 0;
    let pending = null;
    let authCb = null;

    // Gửi thông tin người dùng cho giao diện
    const emit = async u => {
      if (!authCb) return;

      if (!u) return authCb(null);

      let info = null;

      try {
        const snap = await S.getDoc(uref(u));
        let d = snap.exists() ? snap.data() : null;

        if (!d) {
          d = {
            name: regName || (
              u.isAnonymous
                ? "Khách " + u.uid.slice(0, 4)
                : (u.email || "").split("@")[0]
            ),
            avatar: "s0",
            data: {}
          };

          regName = "";
          await S.setDoc(uref(u), d);
        }

        info = {
          uid: u.uid,
          email: (u.email || "").toLowerCase(),
          verified: u.emailVerified,
          anon: u.isAnonymous,
          name: d.name,
          avatar: d.avatar || "s0",
          data: d.data || {}
        };

      } catch (e) {
        console.warn("Không đọc được dữ liệu tài khoản:", e.code || e);

        alert(
          "Đăng nhập được nhưng không đọc được dữ liệu tài khoản (" +
          (e.code || "lỗi lạ") +
          ").\nHãy kiểm tra Firestore Database và Firestore Rules."
        );

        try {
          await A.signOut(auth);
        } catch {}

        return authCb(null);
      }

      authCb(info);
    };

    // Lưu dữ liệu người dùng
    const flushNow = async () => {
      clearTimeout(timer);

      const u = auth.currentUser;
      const d = pending;
      pending = null;

      if (u && d) {
        try {
          await S.setDoc(
            uref(u),
            { data: d },
            { merge: true }
          );
        } catch (e) {
          console.warn("Không lưu được dữ liệu:", e.code || e);
        }
      }
    };

    // API Firebase dành cho Rapflix
    window.RFCloud = {

      onAuth(cb) {
        authCb = cb;
        A.onAuthStateChanged(auth, u => emit(u));
      },

      async loginGuest() {
        try {
          await A.signInAnonymously(auth);
        } catch (e) {
          throw fail(e);
        }
      },

      async register(name, email, pw) {
        regName = name;

        try {
          const u0 = auth.currentUser;

          if (u0 && u0.isAnonymous) {
            // Nâng cấp tài khoản khách, giữ UID và dữ liệu
            const c = await A.linkWithCredential(
              u0,
              A.EmailAuthProvider.credential(email, pw)
            );

            await S.setDoc(
              uref(c.user),
              { name },
              { merge: true }
            );

            A.sendEmailVerification(c.user).catch(() => {});
            await emit(c.user);

          } else {
            const c = await A.createUserWithEmailAndPassword(
              auth,
              email,
              pw
            );

            A.sendEmailVerification(c.user).catch(() => {});
          }

        } catch (e) {
          regName = "";
          throw fail(e);
        }
      },

      // Bình luận phim
      async comments(key) {
        const q = S.query(
          S.collection(db, "movies", encodeURIComponent(key), "comments"),
          S.orderBy("at", "desc"),
          S.limit(40)
        );

        return (await S.getDocs(q)).docs.map(d => {
          const v = d.data();

          return {
            id: d.id,
            uid: v.uid,
            name: v.name,
            avatar: v.avatar,
            text: v.text,
            at: v.at && v.at.toMillis
              ? v.at.toMillis()
              : Date.now()
          };
        });
      },

      async addComment(key, { name, avatar, text }) {
        const u = auth.currentUser;

        if (!u) {
          throw new Error("Hãy đăng nhập để bình luận.");
        }

        try {
          await S.addDoc(
            S.collection(db, "movies", encodeURIComponent(key), "comments"),
            {
              movie: key,
              uid: u.uid,
              name,
              avatar,
              text,
              at: S.serverTimestamp()
            }
          );

        } catch (e) {
          throw e.code === "permission-denied"
            ? new Error("Không đăng được bình luận. Hãy xác minh email trước.")
            : fail(e);
        }
      },

      async delComment(key, id) {
        try {
          await S.deleteDoc(
            S.doc(db, "movies", encodeURIComponent(key), "comments", id)
          );

        } catch (e) {
          throw e.code === "permission-denied"
            ? new Error("Bạn không có quyền xóa bình luận này.")
            : fail(e);
        }
      },

      // Kiểm tra xác minh email
      async refresh() {
        const u = auth.currentUser;

        if (!u) return false;

        try {
          await u.reload();
          await u.getIdToken(true);
        } catch (e) {
          throw fail(e);
        }

        return u.emailVerified;
      },

      // Thống kê đánh giá phim
      async aggregate(key) {
        const q = S.query(
          S.collection(db, "ratings"),
          S.where("movie", "==", key)
        );

        const r = (
          await S.getAggregateFromServer(q, {
            n: S.count(),
            avg: S.average("score")
          })
        ).data();

        return {
          n: r.n || 0,
          avg: r.avg || 0
        };
      }

    };

    dispatchEvent(new Event("rf-cloud-ready"));

  } catch (e) {
    console.warn(
      "Không kết nối được Firebase, dùng chế độ lưu trong trình duyệt:",
      e
    );
  }
})();
