import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const LK = "fcb_lock";
const getLock = () => { try { return JSON.parse(localStorage.getItem(LK)) || { n: 0, until: 0 }; } catch (e) { return { n: 0, until: 0 }; } };
const failed = () => { const l = getLock(); l.n++; if (l.n >= 5) l.until = Date.now() + (l.n >= 10 ? 900000 : 60000); localStorage.setItem(LK, JSON.stringify(l)); };
const base = location.pathname.includes("/global/") ? "../" : "";
const msg = (t, k) => { const el = document.getElementById("loginMsg"); if (el) { el.textContent = t; el.className = "lg-msg " + k; } };
const busy = (b) => { const x = document.getElementById("loginBtn"); if (x) { x.disabled = b; x.textContent = b ? "Memproses..." : "Masuk"; } };
const ERR = {
  "auth/invalid-credential": "Email atau password salah.",
  "auth/invalid-email": "Format email tidak valid.",
  "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
  "auth/network-request-failed": "Koneksi bermasalah. Cek internet kamu."
};

async function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  if (!email || !password) { msg("Email dan password wajib diisi.", "err"); return; }
  const lk = getLock();
  if (Date.now() < lk.until) { msg("Terlalu banyak percobaan. Coba lagi dalam " + Math.ceil((lk.until - Date.now()) / 1000) + " detik.", "err"); return; }
  busy(true); msg("", "");
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    localStorage.removeItem(LK);
    const snap = await getDoc(doc(db, "users", cred.user.uid));
    if (snap.exists() && snap.data().role === "admin") {
      try { sessionStorage.setItem("fcb_adm", "1"); } catch (e) {}
      msg("Login berhasil! Mengalihkan...", "ok");
      setTimeout(() => { location.href = base + "admin.html"; }, 600);
    } else if (snap.exists()) {
      msg("Login berhasil.", "ok");
      setTimeout(() => { location.href = base + "index.html"; }, 600);
    } else {
      msg("Akun ini belum punya role.", "err"); busy(false);
    }
  } catch (err) {
    failed();
    msg(ERR[err.code] || "Login gagal: " + err.code, "err"); busy(false);
  }
}
window.loginUser = loginUser;

function logout() {
  signOut(auth)
    .then(() => { try { sessionStorage.removeItem("fcb_adm"); } catch (e) {} alert("Logout berhasil"); window.location.href = "index.html"; })
    .catch(() => alert("Gagal logout"));
}
window.logout = logout;
