import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.sendFeedback = async (e) => {
  e.preventDefault();
  const form = e.target, btn = form.querySelector("button");
  const nama = (form.querySelector("#nama").value.trim() || "Anonim").slice(0, 60);
  const pesan = form.querySelector("#pesan").value.trim().slice(0, 1000);
  if (!pesan) return notify("Tulis kritik atau saran dulu ya.");
  btn.disabled = true;
  try {
    await addDoc(collection(db, "saran"), { nama, pesan, createdAt: Date.now() });
    form.reset();
    notify("Terima kasih, masukan kamu sudah terkirim.");
  } catch (err) {
    // cadangan kalau database menolak: kirim lewat WhatsApp
    console.error(err);
    location.href = "https://wa.me/6285176896476?text=" + encodeURIComponent(`KRITIK & SARAN\nNama: ${nama}\nPesan: ${pesan}`);
  }
  btn.disabled = false;
};
