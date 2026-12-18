
import { db } from "./firebase.js";

import {
collection,
getDocs,
query,
orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function loadContoh(kategori) {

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

snap.forEach(doc => {  

  const data = doc.data();  

  if (data.kategori !== kategori)  
    return;  

  ditemukan = true;  

  const img = document.createElement("img");  

  img.src = data.imageBase64;  
  img.className = "zoom-img";  
  img.loading = "lazy";  
  img.alt = "Contoh";  

  box.appendChild(img);  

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

};

const toggle = document.querySelector(".toggle-contoh");
const box = document.getElementById("contohBox");

toggle.addEventListener("click", () => {
box.classList.toggle("active");
toggle.classList.toggle("active");
});

// LIGHTBOX SETUP
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

// klik gambar → buka zoom
document.addEventListener("click", (e) => {
if (e.target.classList.contains("zoom-img")) {
lightbox.classList.add("active");
lightboxImg.src = e.target.src;
}
});

// klik background → tutup
lightbox.addEventListener("click", () => {
lightbox.classList.remove("active");
});

console.log("loadContoh.js berhasil dimuat");
