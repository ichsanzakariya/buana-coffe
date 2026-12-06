/* ============================================================
   Bua’na Coffee — landing page script
   ------------------------------------------------------------
   Ubah nomor WhatsApp dan harga di bawah ini saja.
   Nomor harus format internasional tanpa tanda plus, contoh:
   6281234567890 (dari 0812 3456 7890).
   ============================================================ */

const SITE = {
  whatsapp: "62895412160108", // +62 895-4121-60108
  price: 95000,
  maxQty: 20,
  product: "Arabica Kalosi 250 g"
};

const rupiah = (value) => "Rp " + value.toLocaleString("id-ID");

const waLink = (text) =>
  "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);

/* ---------------------------------------------------------- header */

const header = document.getElementById("siteHeader");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("siteNav");

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const closeMenu = () => {
  nav.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Buka menu");
};

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    closeMenu();
    menuBtn.focus();
  }
});

/* ---------------------------------------------------------- order form */

const form = document.getElementById("orderForm");
const qtyInput = document.getElementById("qty");
const summaryText = document.getElementById("summaryText");
const summaryTotal = document.getElementById("summaryTotal");
const variantInputs = form.querySelectorAll('input[name="varian"]');

const fields = {
  nama: document.getElementById("nama"),
  wa: document.getElementById("wa"),
  alamat: document.getElementById("alamat"),
  catatan: document.getElementById("catatan")
};

const clampQty = (value) => {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return 1;
  return Math.min(SITE.maxQty, Math.max(1, n));
};

const currentVariant = () =>
  form.querySelector('input[name="varian"]:checked').value;

const updateSummary = () => {
  const qty = clampQty(qtyInput.value);
  qtyInput.value = qty;
  summaryText.textContent =
    SITE.product + " · " + currentVariant() + " · " + qty + " bungkus";
  summaryTotal.textContent = rupiah(SITE.price * qty);

  form.querySelectorAll(".qty-btn").forEach((btn) => {
    const step = Number(btn.dataset.step);
    btn.disabled =
      (step < 0 && qty <= 1) || (step > 0 && qty >= SITE.maxQty);
  });
};

form.querySelectorAll(".qty-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    qtyInput.value = clampQty(qtyInput.value) + Number(btn.dataset.step);
    updateSummary();
  });
});

qtyInput.addEventListener("input", updateSummary);
qtyInput.addEventListener("blur", updateSummary);
variantInputs.forEach((input) => input.addEventListener("change", updateSummary));

const setError = (field, hasError) => {
  const wrapper = field.closest(".field");
  if (!wrapper) return;
  wrapper.classList.toggle("has-error", hasError);
  field.setAttribute("aria-invalid", hasError ? "true" : "false");
};

const isPhoneValid = (value) => {
  const digits = value.replace(/[^\d]/g, "");
  if (digits.startsWith("62")) return digits.length >= 10 && digits.length <= 15;
  if (digits.startsWith("0")) return digits.length >= 9 && digits.length <= 14;
  return digits.length >= 9 && digits.length <= 14;
};

const validators = {
  nama: (value) => value.trim().length >= 2,
  wa: isPhoneValid,
  alamat: (value) => value.trim().length >= 12
};

Object.entries(fields).forEach(([key, field]) => {
  if (!validators[key]) return;
  field.addEventListener("input", () => {
    if (field.closest(".field").classList.contains("has-error")) {
      setError(field, !validators[key](field.value));
    }
  });
});

const buildMessage = () => {
  const qty = clampQty(qtyInput.value);
  const lines = [
    "Halo Bua’na Coffee, saya mau pesan:",
    "",
    "Produk: " + SITE.product,
    "Varian: " + currentVariant(),
    "Jumlah: " + qty + " bungkus",
    "Total produk: " + rupiah(SITE.price * qty),
    "",
    "Nama: " + fields.nama.value.trim(),
    "WhatsApp: " + fields.wa.value.trim(),
    "Alamat: " + fields.alamat.value.trim()
  ];

  const notes = fields.catatan.value.trim();
  if (notes) lines.push("Catatan: " + notes);

  return lines.join("\n");
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalid = null;

  Object.entries(validators).forEach(([key, isValid]) => {
    const field = fields[key];
    const ok = isValid(field.value);
    setError(field, !ok);
    if (!ok && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    firstInvalid.focus({ preventScroll: true });
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const url = waLink(buildMessage());
  const opened = window.open(url, "_blank", "noopener");
  if (!opened) window.location.href = url;
});

updateSummary();

/* ---------------------------------------------------------- whatsapp links */

const generalMessage =
  "Halo Bua’na Coffee, saya mau tanya soal Arabica Kalosi 250 g.";

["footerWa", "fabWa", "faqWa"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.href = waLink(generalMessage);
    el.target = "_blank";
    el.rel = "noopener";
  }
});

/* Instagram: tab baru hanya di perangkat berpointer presisi.
   Di mobile, biarkan navigasi di tab yang sama supaya app link Instagram
   terbuka, bukan tab browser baru. */
const igLink = document.getElementById("igLink");
const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (igLink && isDesktopPointer) {
  igLink.target = "_blank";
  igLink.rel = "noopener";
}

/* ---------------------------------------------------------- reveal on scroll */

const revealItems = document.querySelectorAll("[data-reveal]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = Math.min(index % 3, 2) * 60 + "ms";
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* ---------------------------------------------------------- footer year */

document.getElementById("year").textContent = new Date().getFullYear();
