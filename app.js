
const ELORA_NIGHTS = [
  { day: 1, title: "تشخیص خواننده", path: "night-1.html" },
  { day: 2, title: "سؤالات چهارگزینه‌ای", path: "night-2.html" },
  { day: 3, title: "جابه‌جایی حروف", path: "night-3.html" },
  { day: 4, title: "پازل تصویری", path: "night-4.html" },
  { day: 5, title: "کلمات برعکس", path: "night-5.html" },
  { day: 6, title: "تشخیص تصویر تار", path: "night-6.html" }
];

function getNight(day) {
  return ELORA_NIGHTS.find(night => night.day === Number(day));
}

function showNightStatus() {
  const status = document.getElementById("nightStatus");

  if (!status) return;

  status.textContent =
    "لینک مسابقه‌ها پس از فعال‌سازی توسط مدیر در دسترس قرار می‌گیرند.";
}

document.addEventListener("DOMContentLoaded", showNightStatus);
