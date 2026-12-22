import { db, auth } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, getDocs, query, orderBy, limit, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const box = document.getElementById("saranList");
const info = (t) => { box.innerHTML = '<p class="empty"></p>'; box.firstChild.textContent = t; };

async function load() {
  try {
    const snap = await getDocs(query(collection(db, "saran"), orderBy("createdAt", "desc"), limit(100)));
    if (snap.empty) return info("Belum ada kritik atau saran.");
    box.innerHTML = "";
    snap.forEach((d) => {
      const x = d.data(), el = document.createElement("div");
      el.className = "saran";
      el.innerHTML = '<b></b><small></small><p></p><button type="button" class="btn ghost">Hapus</button>';
      el.querySelector("b").textContent = x.nama;
      el.querySelector("small").textContent = new Date(x.createdAt).toLocaleString("id-ID");
      el.querySelector("p").textContent = x.pesan;
      const del = el.querySelector("button");
      del.onclick = async () => {
        if (del.textContent === "Hapus") return (del.textContent = "Yakin hapus?");
        try { await deleteDoc(doc(db, "saran", d.id)); load(); } catch (e) { del.textContent = "Gagal hapus"; }
      };
      box.appendChild(el);
    });
  } catch (e) { info("Gagal memuat. Pastikan firestore.rules terbaru sudah dipasang."); }
}
// muat setelah login admin siap, dan setiap kembali ke Ringkasan
onAuthStateChanged(auth, (u) => u && load());
window.addEventListener("hashchange", () => ["", "#ringkasan"].includes(location.hash) && load());
