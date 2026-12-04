/* إعدادات قابلة للتبديل: غيّر الرقم والإيميل واسم السنتر من هنا فقط */
const CONFIG = {
  centerName: "سنتر المتفوق",
  whatsapp: "201000000000",            // placeholder: رقم بصيغة دولية بدون +
  email: "info@example.com"            // placeholder
};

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

["#waFab", "#waMain"].forEach((s) => { $(s).href = "https://wa.me/" + CONFIG.whatsapp; });
$("#mailLink").href = "mailto:" + CONFIG.email;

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
  const url = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  status.className = "form-status";
  status.textContent = "جاري فتح واتساب برسالة طلبك...";
  window.open(url, "_blank", "noopener");
});
