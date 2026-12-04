/* إعدادات قابلة للتبديل: غيّر الرقم والإيميل واسم السنتر من هنا فقط */
/* ===== إعدادات العميل: املأ القيم دي فقط لما البيانات الحقيقية تتأكد =====
   whatsapp: رقم بصيغة دولية بدون + (مثال: 20XXXXXXXXXX)
   email: بريد السنتر
   طول ما القيمتين فاضيين، الموقع في وضع النسخة التجريبية: مفيش حاجة بتتفتح أو بتتبعت. */
const CONFIG = {
  centerName: "سنتر المتفوق",
  whatsapp: "",   // <<< رقم واتساب العميل هنا
  email: ""       // <<< إيميل العميل هنا
};
const DEMO = !CONFIG.whatsapp;

document.documentElement.classList.add("js");

const $ = (s) => document.querySelector(s);
const header = $("#siteHeader");
const nav = $("#siteNav");
const toggle = $("#navToggle");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 4), { passive: true });

$("#demoClose").addEventListener("click", () => { $("#demoBar").hidden = true; });
$("#year").textContent = new Date().getFullYear();

const toast = $("#demoToast");
let toastTimer;
function showToast() {
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
}
document.querySelectorAll("[data-contact]").forEach((el) => {
  const kind = el.dataset.contact;
  if (DEMO || (kind === "mail" && !CONFIG.email)) {
    el.addEventListener("click", (e) => { e.preventDefault(); showToast(); });
  } else if (kind === "wa") el.href = "https://wa.me/" + CONFIG.whatsapp;
  else if (kind === "phone") el.href = "tel:+" + CONFIG.whatsapp;
  else if (kind === "mail") el.href = "mailto:" + CONFIG.email;
});

/* فورم الحجز: يفتح واتساب برسالة جاهزة */
const form = $("#regForm");
const status = $("#formStatus");
function setErr(id, field, bad) {
  $(id).hidden = !bad;
  field.setAttribute("aria-invalid", bad ? "true" : "false");
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.replace(/[\s\-+]/g, "");
  const stage = form.stage.value;
  const okName = name.length > 1, okPhone = /^[0-9٠-٩]{10,}$/.test(phone), okStage = !!stage;
  setErr("#nameError", form.name, !okName);
  setErr("#phoneError", form.phone, !okPhone);
  setErr("#stageError", form.stage, !okStage);
  if (!(okName && okPhone && okStage)) {
    status.className = "form-status error";
    status.textContent = "راجع الحقول المعلّمة وجرّب تاني.";
    return;
  }
  const lines = [
    "طلب حجز جديد - " + CONFIG.centerName,
    "الاسم: " + name,
    "الموبايل: " + form.phone.value.trim(),
    "المرحلة: " + stage,
    form.subject.value && "المادة: " + form.subject.value,
    form.group.value && "المجموعة: " + form.group.value,
    form.notes.value.trim() && "ملاحظات: " + form.notes.value.trim()
  ].filter(Boolean);
  status.className = "form-status";
  if (DEMO) {
    status.textContent = "نسخة تجريبية: الطلب اتسجّل كعيّنة بس ومفيش حاجة اتبعتت لأي حد.";
    return;
  }
  const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  status.textContent = "جاري فتح واتساب برسالة طلبك...";
  window.open(url, "_blank", "noopener");
});
