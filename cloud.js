
// =====================================================================
// cloud.js – Firebase Authentication + Cloud Firestore
// Rapflix
// =====================================================================

const cfg = window.RF_FIREBASE || {};
const V = "10.12.2";

const VI = {
  "auth/invalid-email": "Email không hợp lệ.",
  "auth/email-already-in-use": "Email này đã được đăng ký.",
  "auth/weak-password": "Mật khẩu quá yếu, hãy dùng ít nhất 8 ký tự.",
  "auth/invalid-credential": "Bạn nhập sai email hoặc mật khẩu.",
  "auth/wrong-password": "Bạn nhập sai email hoặc mật khẩu.",
  "auth/user-not-found": "Bạn nhập sai email hoặc mật khẩu.",
  "auth/too-many-requests": "Bạn thử quá nhiều lần, hãy đợi một lúc.",
  "auth/network-request-failed": "Máy chủ không kết nối được mạng.",
  "auth/user-disabled": "Tài khoản này đã bị khóa.",
  "auth/credential-already-in-use": "Email này đã được đăng ký.",
  "auth/admin-restricted-operation": "Bạn chưa bật đăng nhập ẩn danh trong Firebase.",
  "auth/operation-not-allowed": "Bạn chưa bật phương thức đăng nhập này trong Firebase.",
  "auth/unauthorized-domain": "Tên miền chưa được thêm vào Firebase Authorized domains.",
  "auth/invalid-api-key": "apiKey trong firebase-config.js bị sai.",
  "auth/configuration-not-found": "Bạn chưa bật Authentication trong Firebase.",
  "auth/internal-error": "Máy chủ Firebase báo lỗi.",
  "permission-denied": "Firebase từ chối thao tác. Bạn hãy kiểm tra Firestore Rules.",
  "unavailable": "Không kết nối được Firestore. Bạn hãy kiểm tra mạng và trạng thái Firebase.",
  "failed-precondition": "Firestore chưa được cấu hình đúng hoặc thiếu chỉ mục.",
  "not-found": "Không tìm thấy tài liệu hoặc cơ sở dữ liệu."
};

const fail = e => {
  const m = new Error(VI[e?.code] || "Có lỗi, hãy thử lại.");
  m.code = e?.code;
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
    let authCb = null;

    // ================================================================
    // GỬI THÔNG TIN TÀI KHOẢN CHO GIAO DIỆN
    // ================================================================

    const emit = async u => {
      if (!authCb) return;

      if (!u) {
        authCb(null);
        return;
      }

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

        const info = {
          uid: u.uid,
          email: (u.email || "").toLowerCase(),
          verified: u.emailVerified,
          anon: u.isAnonymous,
          name: d.name,
          avatar: d.avatar || "s0",
          data: d.data || {}
        };

        authCb(info);

      } catch (e) {
        console.warn("Lỗi đọc tài khoản chi tiết:", e);
        console.log("Firebase error code:", e.code);
        console.log("Firebase error message:", e.message);

        alert(
          "Đăng nhập được nhưng không đọc được dữ liệu tài khoản (" +
          (e.code || "lỗi lạ") +
          ").\nHãy kiểm tra Firestore Database và Firestore Rules."
        );

        authCb(null);
      }
    };

    // ================================================================
    // API FIREBASE CHO RAPFLIX
    // ================================================================

    window.RFCloud = {

      // Theo dõi trạng thái đăng nhập
      onAuth(cb) {
        authCb = cb;
        return A.onAuthStateChanged(auth, u => emit(u));
      },

      // Đăng nhập khách
      async loginGuest() {
        try {
          await A.signInAnonymously(auth);
        } catch (e) {
          throw fail(e);
        }
      },

      // Đăng xuất
      async logout() {
        try {
          await A.signOut(auth);
        } catch (e) {
          throw fail(e);
        }
      },

      // Đăng ký Email / Password
      async register(name, email, pw) {
        regName = name;

        try {
          const u0 = auth.currentUser;

          if (u0 && u0.isAnonymous) {
            // Nâng cấp tài khoản khách, giữ UID và dữ liệu cũ
            const credential = A.EmailAuthProvider.credential(email, pw);

            const c = await A.linkWithCredential(u0, credential);

            await S.setDoc(
              uref(c.user),
              { name },
              { merge: true }
            );

            A.sendEmailVerification(c.user).catch(() => { });
            await emit(c.user);

          } else {
            const c = await A.createUserWithEmailAndPassword(
              auth,
              email,
              pw
            );

            A.sendEmailVerification(c.user).catch(() => { });
          }

        } catch (e) {
          regName = "";
          throw fail(e);
        }
      },

      // Đăng nhập Email / Password
      async login(email, pw) {
        try {
          await A.signInWithEmailAndPassword(auth, email, pw);
        } catch (e) {
          throw fail(e);
        }
      },

      // Gửi lại email xác minh
      async resendVerification() {
        const u = auth.currentUser;
        if (!u) throw new Error("Bạn chưa đăng nhập.");

        try {
          await A.sendEmailVerification(u);
        } catch (e) {
          throw fail(e);
        }
      },

      // Kiểm tra xác minh email
      async refresh() {
        const u = auth.currentUser;
        if (!u) return false;

        try {
          await u.reload();
          await u.getIdToken(true);
          return u.emailVerified;
        } catch (e) {
          throw fail(e);
        }
      },

      // Lấy thông tin người dùng hiện tại
      currentUser() {
        return auth.currentUser;
      },

      // ==============================================================
      // FIRESTORE – DỮ LIỆU NGƯỜI DÙNG
      // ==============================================================

      // Lưu dữ liệu người dùng
      async saveData(data) {
        const u = auth.currentUser;
        if (!u) throw new Error("Bạn chưa đăng nhập.");

        try {
          await S.setDoc(
            uref(u),
            { data },
            { merge: true }
          );
        } catch (e) {
          console.error("Lỗi lưu dữ liệu:", e);
          throw fail(e);
        }
      },

      async saveProfile(profile) {
        return this.updateProfile(profile);
      },

      async resend() {
        return this.resendVerification();
      },

      async reset(email) {
        try {
          await A.sendPasswordResetEmail(auth, email);
        } catch (e) {
          throw fail(e);
        }
      },

      async setVote(key, score) {
        const u = auth.currentUser;
        if (!u) throw new Error("Bạn chưa đăng nhập.");

        const id = encodeURIComponent(key) + "_" + u.uid;
        const ref = S.doc(db, "ratings", id);

        try {
          if (!score) {
            await S.deleteDoc(ref);
          } else {
            await S.setDoc(ref, {
              movie: key,
              uid: u.uid,
              score: Number(score)
            });
          }
        } catch (e) {
          throw fail(e);
        }
      },

      async flush() {
        // Các thao tác saveData đã được await khi gọi trực tiếp.
        return;
      },

      // Cập nhật tên và avatar
      async updateProfile({ name, avatar }) {
        const u = auth.currentUser;
        if (!u) throw new Error("Bạn chưa đăng nhập.");

        const update = {};

        if (name !== undefined) update.name = name;
        if (avatar !== undefined) update.avatar = avatar;

        try {
          await S.setDoc(uref(u), update, { merge: true });
          await emit(u);
        } catch (e) {
          throw fail(e);
        }
      },

      // ==============================================================
      // BÌNH LUẬN PHIM
      // ==============================================================

      async comments(key) {
        try {
          const q = S.query(
            S.collection(db, "movies", encodeURIComponent(key), "comments"),
            S.orderBy("at", "desc"),
            S.limit(40)
          );

          const result = await S.getDocs(q);

          return result.docs.map(d => {
            const v = d.data();

            return {
              id: d.id,
              uid: v.uid,
              name: v.name,
              avatar: v.avatar,
              text: v.text,
              at: v.at?.toMillis
                ? v.at.toMillis()
                : Date.now()
            };
          });

        } catch (e) {
          throw fail(e);
        }
      },

      async addComment(key, { name, avatar, text }) {
        const u = auth.currentUser;
        if (!u) throw new Error("Hãy đăng nhập để bình luận.");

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
            ? new Error("Không đăng được bình luận. Hãy kiểm tra xác minh email và Firestore Rules.")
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

      // ==============================================================
      // ĐÁNH GIÁ PHIM
      // ==============================================================

      async aggregate(key) {
        try {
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

        } catch (e) {
          throw fail(e);
        }
      }

    };

    dispatchEvent(new Event("rf-cloud-ready"));

    console.log("Rapflix Firebase connected successfully.");

  } catch (e) {
    console.warn(
      "Không kết nối được Firebase:",
      e
    );
  }
})();
