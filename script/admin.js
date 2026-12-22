import { auth, db } from "./firebase.js";

import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import {
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


// =====================
// LOGOUT
// =====================
async function logout() {
  try {
    await signOut(auth);
    window.location.replace("index.html");
  } catch (err) {
    console.error("Logout error:", err);
    alert("Gagal logout");
  }
}


// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("uploadBtn");
  const fileInput = document.getElementById("fileInput");
  const kategoriInput = document.getElementById("kategoriContoh");

  const preview = document.getElementById("previewImg");
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("imgModalContent");

  let selectedFile = null;

  // CEK ELEMENT
  if (!btn || !fileInput || !kategoriInput || !preview || !modal || !modalImg) {
    console.error("Element tidak lengkap");
    return;
  }

  // =====================
  // PILIH FILE → PREVIEW
  // =====================
  fileInput.addEventListener("change", () => {

    selectedFile = fileInput.files?.[0] || null;

    if (!selectedFile) {
      preview.src = "";
      preview.style.display = "none";
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      preview.src = e.target.result;
      preview.style.display = "block";

      // CLICK PREVIEW → OPEN MODAL
      preview.onclick = () => {
        modal.classList.add("active");
        modalImg.src = e.target.result;
      };
    };

    reader.readAsDataURL(selectedFile);
  });


  // =====================
  // CLOSE MODAL
  // =====================
  modal.addEventListener("click", () => {
    modal.classList.remove("active");
    modalImg.src = "";
  });


  // =====================
  // UPLOAD
  // =====================
  btn.addEventListener("click", async () => {

    if (!selectedFile) {
      alert("Pilih gambar dulu");
      return;
    }

    const kategori = kategoriInput.value?.trim();

    if (!kategori) {
      alert("Kategori belum diisi");
      return;
    }

    try {

      const img = new Image();

      btn.disabled = true;

      img.onload = async () => {
        try {

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const MAX_WIDTH = 600;

        let w = img.width;
        let h = img.height;

        if (w > MAX_WIDTH) {
          h = h * (MAX_WIDTH / w);
          w = MAX_WIDTH;
        }

        canvas.width = w;
        canvas.height = h;

        ctx.drawImage(img, 0, 0, w, h);

        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);

        await addDoc(collection(db, "contoh"), {
          kategori: kategori.toLowerCase(),
          imageBase64: compressedBase64,
          createdAt: Date.now()
        });

        alert("Upload berhasil!");
location.reload();
        // RESET
        selectedFile = null;
        fileInput.value = "";
        preview.src = "";
        preview.style.display = "none";
        modal.classList.remove("active");
        modalImg.src = "";

        } catch (err) {
          console.error("Upload error:", err);
          alert("Upload gagal: " + err.message);
          btn.disabled = false;
        }
      };

      img.onerror = () => {
        btn.disabled = false;
        alert("Gagal membaca gambar");
      };

      img.src = URL.createObjectURL(selectedFile);

    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload gagal: " + err.message);
    }
  });

});

console.log("admin.js siap");