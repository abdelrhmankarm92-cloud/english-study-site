
const params = new URLSearchParams(window.location.search);
const gradeName = params.get("grade") || "الصف الدراسي";

document.getElementById("gradeTitle").textContent = gradeName;
document.title = gradeName + " | Mr Ahmed English";

document.getElementById("year").textContent =
  new Date().getFullYear();

const panel = document.getElementById("contentPanel");

const sections = {
  videos: {
    title: "فيديوهات الشرح",
    description: "فيديوهات شرح المنهج مع مستر أحمد.",
    icon: "🎥"
  },
  lessons: {
    title: "الدروس التعليمية",
    description: "دروس المنهج مرتبة لتسهيل المذاكرة.",
    icon: "📚"
  },
  books: {
    title: "المذكرات والملخصات",
    description: "ملفات المراجعة والمذكرات الدراسية.",
    icon: "📄"
  },
  exams: {
    title: "الامتحانات والتدريبات",
    description: "تدريبات واختبارات لمراجعة مستواك.",
    icon: "✍️"
  }
};

function showSection(section) {
  const item = sections[section];

  if (!item) return;

  panel.innerHTML = `
    <div class="panel-heading">
      <div class="study-icon">${item.icon}</div>
      <div>
        <h2>${item.title}</h2>
        <p>${item.description}</p>
      </div>
    </div>

    <div class="coming-soon">
      <div>📌</div>
      <h3>المحتوى التعليمي قيد الإضافة</h3>
      <p>
        سيتم إضافة محتوى ${item.title}
        الخاص بـ ${gradeName} هنا.
      </p>
      <p class="free-label">جميع المحتويات مجانية</p>
    </div>
  `;

  panel.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

console.log("Grade page loaded:", gradeName);
