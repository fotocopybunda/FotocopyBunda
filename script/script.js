function openLogin() {
  document.getElementById("loginOverlay").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginOverlay").style.display = "none";
}

// ===== FIREBASE LOGIN =====
async function loginUser() {
  const emailEl = document.getElementById("email");
  const passEl = document.getElementById("password");

  const email = emailEl.value.trim();
  const password = passEl.value.trim();


  // VALIDASI WAJIB
  if (!email || !password) {
    alert("Email dan password tidak boleh kosong!");
    return;
  }

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);

    console.log("LOGIN SUCCESS:", userCred.user);

    closeLogin(); // kalau kamu punya popup close

  } catch (err) {
    console.log("ERROR LOGIN:", err.code, err.message);
    alert("Login gagal: " + err.code);
  }
}

// biar bisa dipanggil dari HTML
window.loginUser = loginUser;
window.openLogin = openLogin;
window.closeLogin = closeLogin;

/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {

  /* CARD TOGGLE */
  document.querySelectorAll(".toggle-title").forEach(title => {
    title.addEventListener("click", () => {
      const card = title.closest(".card");
      if (card) card.classList.toggle("active");
    });
  });

  /* ENTER BUTTON SCROLL */
  const enterBtn = document.getElementById("enterBtn");

  if (enterBtn) {
    enterBtn.addEventListener("click", (e) => {
      e.preventDefault();

      document.body.classList.remove("lock-scroll");

      setTimeout(() => {
        document.querySelector("#layanan")?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);
    });
  }

  /* LIGHTBOX */
  const lightbox = document.getElementById("lightbox");

  if (lightbox) {

    const lightboxImg = lightbox.querySelector("img");
    const images = document.querySelectorAll(".zoom-img");

    images.forEach(img => {
      img.addEventListener("click", () => {
        lightbox.classList.add("active");
        if (lightboxImg) lightboxImg.src = img.src;
      });
    });

    lightbox.addEventListener("click", () => {
      lightbox.classList.remove("active");
    });
  }



// klik overlay = close
  const overlay = document.getElementById("orderOverlay");

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeOrder();
      }
    });
  }


});

/* =========================
   FEEDBACK WA
========================= */
function sendFeedback(e){
  e.preventDefault();

  const namaEl = document.getElementById("nama");
  const pesanEl = document.getElementById("pesan");

  if (!namaEl || !pesanEl) return;

  const nama = namaEl.value;
  const pesan = pesanEl.value;

  const text = `
KRITIK & SARAN

Nama: ${nama || "Anonim"}
Pesan: ${pesan}
`;

  const waUrl = `https://wa.me/6285176896476?text=${encodeURIComponent(text)}`;

  window.open(waUrl, "_blank");
}

/* =========================
   STATE
========================= */
let selectedTemp = "";
let layananArr = [];

/* =========================
   POPUP CONTROL
========================= */
function openOrder() {
  const el = document.getElementById("orderOverlay");
  if (el) el.style.display = "flex";
}

function closeOrder() {
  const el = document.getElementById("orderOverlay");
  if (el) el.style.display = "none";
}

window.openOrder = openOrder;
window.closeOrder = closeOrder;

/* =========================
   DROPDOWN
========================= */
function toggleDropdown() {
  const el = document.getElementById("dropdownList");
  if (!el) return;

  el.style.display = el.style.display === "block" ? "none" : "block";
}

function chooseLayanan(val){
  selectedTemp = val;

  document.getElementById("selectedText").innerText = val;
  document.getElementById("dropdownList").style.display = "none";

  checkJilid();
}

window.toggleDropdown = toggleDropdown;
window.chooseLayanan = chooseLayanan;

/* =========================
   TAMBAH LAYANAN
========================= */
function addLayanan() {
  if (!selectedTemp) return;

  if (!layananArr.includes(selectedTemp)) {
    layananArr.push(selectedTemp);
    renderLayanan();
  }

  checkJilid();
}

window.addLayanan = addLayanan;

/* =========================
   HAPUS LAYANAN
========================= */
function removeLayanan(index) {
  layananArr.splice(index, 1);
  renderLayanan();
}

window.removeLayanan = removeLayanan;

/* =========================
   RENDER CHIP
========================= */
function renderLayanan() {
  const container = document.getElementById("layananList");
  if (!container) return;

  container.innerHTML = "";

  layananArr.forEach((item, i) => {
    const el = document.createElement("div");
    el.className = "layanan-item";
    el.innerHTML = `
      ${item} 
      <span onclick="removeLayanan(${i})"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></span>
    `;
    container.appendChild(el);
  });
}

/* =========================
   KLIK LUAR = TUTUP DROPDOWN
========================= */
document.addEventListener("click", function (e) {
  const select = document.querySelector(".custom-select");
  const list = document.getElementById("dropdownList");

  if (!select || !list) return;

  if (!select.contains(e.target)) {
    list.style.display = "none";
  }
});

/* =========================
   KIRIM KE WHATSAPP
========================= */


function sendOrder(e) {
  e.preventDefault();

  const nama = document.getElementById("ordNama")?.value.trim() || "";
  const custom = document.getElementById("layananCustom")?.value.trim() || "";
  const ukuran = document.getElementById("ordUkuran")?.value || "";
  const calc = window.StoreCalc ? window.StoreCalc.summary() : null;
  const jumlah = calc ? (calc.items.length ? "ok" : "") : (document.getElementById("ordJumlah")?.value || "");
  const catatan = document.getElementById("ordCatatan")?.value.trim() || "";

  const jenisKertas = document.getElementById("jenisKertas")?.value || "";
  const warnaBuffalo = document.getElementById("warnaBuffalo")?.value.trim() || "";

  const jenisJilid = document.getElementById("jenisJilid")?.value || "";
  const warnaJilid = document.getElementById("warnaJilid")?.value.trim() || "";

  let finalLayanan = [...layananArr];
  if (custom) finalLayanan.push(custom);

  if (!nama) return alert("Nama wajib diisi!");
  if (!finalLayanan.length) return alert("Pilih layanan dulu!");
  if (!jumlah) return alert("Isi jumlah lembar/buku dulu!");

  let text = `PESANAN PRINT\n\n`;
  text += `Nama: ${nama}\n`;
  text += `Layanan: ${finalLayanan.join(", ")}\n`;
  text += `Ukuran: ${ukuran || "-"}\n`;
  text += `Jenis Kertas: ${jenisKertas || "-"}\n`;

  if (jenisKertas === "Buffalo" && warnaBuffalo) {
    text += `Warna Buffalo: ${warnaBuffalo}\n`;
  }

  if (finalLayanan.includes("Jilid")) {
    if (jenisJilid) text += `Jenis Jilid: ${jenisJilid}\n`;
    if (warnaJilid) text += `Warna Jilid: ${warnaJilid}\n`;
  }

  text += calc ? `Rincian:\n${calc.text}\n` : `Jumlah: ${jumlah}\n`;
  text += `Catatan:\n${catatan || "-"}`;

  waURL = `https://wa.me/6285176896476?text=${encodeURIComponent(text)}`;

  // tampilkan modal
  document.getElementById("toastModal").style.display = "flex";
}

function confirmWA() {
  document.getElementById("toastModal").style.display = "none";

  setTimeout(() => {
    window.open(waURL, "_blank");
  }, 200);

  resetOrderForm();
  closeOrder();
}

window.sendOrder = sendOrder;

/* =========================
   RESET FORM
========================= */
function resetForm() {
  layananArr = [];
  selectedTemp = "";

  const form = document.querySelector(".order-box form");
  if (form) form.reset();

  const text = document.getElementById("selectedText");
  if (text) text.innerText = "Pilih layanan";

  renderLayanan();
}


function checkJilid(){
  const box = document.getElementById("jilidOptions");

  if (!box) return;

  const isJilid =
    layananArr.includes("Jilid") || selectedTemp === "Jilid";

  box.style.display = isJilid ? "block" : "none";
}


function toggleQR() {
  const box = document.getElementById("qrisBox");

  if (!box) return;

  box.style.display =
    box.style.display === "block" ? "none" : "block";
}

window.toggleQR = toggleQR;

function openQRFull() {
  document.getElementById("qrisFull").style.display = "flex";
}

function closeQRFull() {
  document.getElementById("qrisFull").style.display = "none";
}

window.openQRFull = openQRFull;
window.closeQRFull = closeQRFull;

function handleKertas() {
  const jenis = document.getElementById("jenisKertas").value;
  const buffaloBox = document.getElementById("buffaloOptions");

  if (!buffaloBox) return;

  if (jenis === "Buffalo") {
    buffaloBox.style.display = "block";
  } else {
    buffaloBox.style.display = "none";
  }
}

window.handleKertas = handleKertas;

function resetOrderForm() {
  document.getElementById("ordNama").value = "";
  document.getElementById("layananCustom").value = "";
  document.getElementById("ordUkuran").value = "";
  document.getElementById("ordJumlah").value = "";
  document.getElementById("ordCatatan").value = "";

  document.getElementById("jenisKertas").value = "";
  document.getElementById("warnaBuffalo").value = "";

  if (window.StoreCalc) StoreCalc.reset();
  document.getElementById("warnaJilid").value = "";

  // reset layanan
  layananArr = [];
  document.getElementById("layananList").innerHTML = "";

  // hide option
  document.getElementById("buffaloOptions").style.display = "none";
  document.getElementById("jilidOptions").style.display = "none";
}

const fbMenuBtn =
document.getElementById("fbMenuBtn");

const fbSidebar =
document.getElementById("fbSidebar");

const fbOverlay =
document.getElementById("fbOverlay");

if (fbMenuBtn && fbSidebar && fbOverlay){

  fbMenuBtn.addEventListener("click", () => {
    fbSidebar.classList.add("active");
    fbOverlay.classList.add("active");
  });

  fbOverlay.addEventListener("click", () => {
    fbSidebar.classList.remove("active");
    fbOverlay.classList.remove("active");
  });

}

window.showLayanan = function(){

  const layanan =
  document.getElementById("layanan");

  layanan.classList.toggle("active");

  layanan.scrollIntoView({
    behavior:"smooth"
  });

};