// =====================================================================
//  firebase-config.js  –  CẤU HÌNH MÁY CHỦ TÀI KHOẢN (Firebase)
//
//  Để trống (như dưới đây): trang chạy ở chế độ cũ, tài khoản lưu trong
//  trình duyệt của từng người.
//  Điền đủ 4 giá trị: tài khoản, yêu thích, đã xem, điểm chấm và thời gian
//  xem sẽ lưu trên máy chủ, đăng nhập được trên mọi thiết bị.
//
//  Lấy 4 giá trị này ở: Firebase Console → Project settings → Your apps → Web app → firebaseConfig.
//  (Các giá trị này không phải mật khẩu bí mật, bảo vệ nằm ở luật trong file firestore.rules.)
// =====================================================================
window.RF_FIREBASE = {
  apiKey: "AIzaSyATNTAzun8RwQ2whq3W5LuHnw0mYphGpIE",
  authDomain: "rapflix-bbc01.firebaseapp.com",
  projectId: "rapflix-bbc01",
  storageBucket: "rapflix-bbc01.firebasestorage.app",
  messagingSenderId: "565435860051",
  appId: "1:565435860051:web:96fffc9d2733f18e9572a6",
  measurementId: "G-ZMMHKM52KE"
};

// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
//const firebaseConfig = {
//apiKey: "AIzaSyATNTAzun8RwQ2whq3W5LuHnw0mYphGpIE",
//authDomain: "rapflix-bbc01.firebaseapp.com",
//projectId: "rapflix-bbc01",
//storageBucket: "rapflix-bbc01.firebasestorage.app",
//messagingSenderId: "565435860051",
//appId: "1:565435860051:web:96fffc9d2733f18e9572a6",
//measurementId: "G-ZMMHKM52KE"
//};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
