import { db } from "./firebase.js";

import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function loadContohAdmin(kategori) {

  const box = document.getElementById("contohBox");

  if (!box) {
    console.error("Element #contohBox tidak ditemukan");
    return;
  }

  try {

    box.innerHTML = "<p>Memuat contoh...</p>";

    const q = query(
      collection(db, "contoh"),
      orderBy("createdAt", "desc")
    );

    const snap = await getDocs(q);

    box.innerHTML = "";

    let ditemukan = false;

    snap.forEach(docSnap => {

      const data = docSnap.data();

      if (data.kategori !== kategori)
        return;

      ditemukan = true;

      // WRAPPER
      const wrapper = document.createElement("div");
      wrapper.className = "admin-img-box";

      // GAMBAR
      const img = document.createElement("img");

      img.src = data.imageBase64;
      img.className = "admin-img";
      img.loading = "lazy";
      img.alt = "Contoh";

      // MODAL ZOOM
      img.addEventListener("click", () => {

        const modal =
          document.getElementById("imgModal");

        const modalImg =
          document.getElementById("imgModalContent");

        modalImg.src = img.src;

        modal.classList.add("active");

      });

      // TOMBOL HAPUS
      const btn = document.createElement("button");

      btn.className = "admin-delete-btn";
      btn.innerHTML = "&times;";

      btn.onclick = async (e) => {

        e.stopPropagation();

        if (!confirm("Hapus gambar ini?"))
          return;

        try {

          await deleteDoc(
            doc(db, "contoh", docSnap.id)
          );

          // reload daftar gambar
          loadContohAdmin(kategori);

        } catch (err) {

          console.error(err);
          alert("Gagal menghapus gambar");

        }

      };

      wrapper.appendChild(img);
      wrapper.appendChild(btn);

      box.appendChild(wrapper);

    });

    if (!ditemukan) {

      box.innerHTML = `
        <p style="text-align:center;">
          Belum ada contoh gambar.
        </p>
      `;

    }

  } catch (err) {

    console.error("Gagal load contoh:", err);

    box.innerHTML = `
      <p style="text-align:center;">
        Gagal memuat gambar.
      </p>
    `;

  }

}

// TOGGLE CONTOH
const toggle =
  document.querySelector(".toggle-contoh");

const box =
  document.getElementById("contohBox");

if (toggle && box) {

  toggle.addEventListener("click", () => {

    box.classList.toggle("active");
    toggle.classList.toggle("active");

  });

}

// MODAL CLOSE
const modal =
  document.getElementById("imgModal");

if (modal) {

  modal.addEventListener("click", () => {

    modal.classList.remove("active");

  });

}

console.log("adminContoh.js berhasil dimuat");