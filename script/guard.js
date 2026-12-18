import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
const base = location.pathname.includes("/admin/") ? "../" : "";
const IDLE_MIN = 30;
const out = () => { try { sessionStorage.removeItem("fcb_adm"); } catch (e) {} location.replace(base + "index.html"); };
let marked = false; try { marked = sessionStorage.getItem("fcb_adm") === "1"; } catch (e) {}
if (!marked) out();
export async function logout() { try { await signOut(auth); } catch (e) {} out(); }
window.logout = logout;
document.addEventListener("click", (e) => { if (e.target.closest("#adLogout")) logout(); });
function idle() {
  let t; const reset = () => { clearTimeout(t); t = setTimeout(logout, IDLE_MIN * 60000); };
  ["click", "keydown", "touchstart", "scroll", "pointermove"].forEach((ev) => addEventListener(ev, reset, { passive: true }));
  reset();
}
export const adminReady = new Promise((resolve) => {
  onAuthStateChanged(auth, async (u) => {
    if (!u || !marked) return out();
    try {
      const s = await getDoc(doc(db, "users", u.uid));
      if (s.exists() && s.data().role === "admin") { document.documentElement.classList.remove("lock"); idle(); resolve(u); }
      else { await signOut(auth); out(); }
    } catch (e) { out(); }
  });
});

// Cegah halaman admin muncul lagi dari cache tombol "Back" setelah logout
addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
