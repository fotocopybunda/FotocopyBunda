function openLogin() {
  document.getElementById("loginOverlay").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginOverlay").style.display = "none";
}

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
    // keluarkan dari section beranimasi supaya selalu tampil penuh di layar
    document.body.appendChild(overlay);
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
  const [removed] = layananArr.splice(index, 1);
  if (removed === selectedTemp) {
    selectedTemp = "";
    document.getElementById("selectedText").innerText = "Pilih layanan";
  }
  renderLayanan();
  checkJilid();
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
  // jumlah bersifat opsional
  const jumlah = custom ? (document.getElementById("ordJumlah")?.value || "") : "";
  const catatan = document.getElementById("ordCatatan")?.value.trim() || "";

  const jenisKertas = document.getElementById("jenisKertas")?.value || "";
  const warnaBuffalo = document.getElementById("warnaBuffalo")?.value.trim() || "";

  const jenisJilid = document.getElementById("jenisJilid")?.value || "";
  const warnaJilid = document.getElementById("warnaJilid")?.value.trim() || "";

  let finalLayanan = [...layananArr];
  if (custom) finalLayanan.push(custom);

  if (!nama) return notify("Nama wajib diisi ya.");
  if (!finalLayanan.length) return notify("Pilih layanan dulu ya.");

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

  if (calc && calc.items.length) text += `Rincian:\n${calc.text}\n`;
  if (jumlah) text += `Jumlah${custom ? " " + custom : ""}: ${jumlah}\n`;
  if (!jumlah && !(calc && calc.items.length)) text += `Jumlah: menyusul\n`;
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

// kolom "Jumlah" muncul kalau user menulis layanan lain
document.addEventListener("input", (e) => {
  if (e.target.id !== "layananCustom") return;
  const q = document.getElementById("ordJumlah");
  if (q) q.style.display = e.target.value.trim() ? "block" : "none";
});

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
  document.getElementById("ordJumlah").style.display = "";
  document.getElementById("ordCatatan").value = "";

  document.getElementById("jenisKertas").value = "";
  document.getElementById("warnaBuffalo").value = "";

  if (window.StoreCalc) StoreCalc.reset();
  document.getElementById("warnaJilid").value = "";

  // reset layanan
  layananArr = [];
  selectedTemp = "";
  document.getElementById("selectedText").innerText = "Pilih layanan";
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

/* Pop-up peringatan sesuai tema (pengganti alert bawaan browser) */
function notify(pesan) {
  const el = document.createElement("div");
  el.className = "toast-modal";
  el.style.display = "flex";
  el.innerHTML = '<div class="toast-box" role="alertdialog"><p></p><button type="button">Oke</button></div>';
  el.querySelector("p").textContent = pesan;
  el.querySelector("button").onclick = () => el.remove();
  document.body.appendChild(el);
  el.querySelector("button").focus();
}

/* Pilihan (select) bertema, pengganti daftar polos bawaan HP */
function pilihBertema(select) {
  const el = document.createElement("div");
  el.className = "toast-modal pick";
  el.style.display = "flex";
  el.innerHTML = '<div class="pick-box" role="listbox"></div>';
  [...select.options].forEach((o) => {
    if (o.disabled) return;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = o.textContent;
    if (o.selected) b.className = "on";
    b.onclick = () => {
      select.value = o.value;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
      el.remove();
    };
    el.firstChild.appendChild(b);
  });
  el.onclick = (e) => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

window.addEventListener("load", () => {
  document.querySelectorAll("select:not([multiple])").forEach((s) => {
    const w = document.createElement("div");
    w.className = "pick-wrap";
    w.tabIndex = 0;
    s.tabIndex = -1;
    s.before(w);
    w.appendChild(s);
    w.onclick = (e) => { e.preventDefault(); pilihBertema(s); };
    w.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pilihBertema(s); } };
  });
});
