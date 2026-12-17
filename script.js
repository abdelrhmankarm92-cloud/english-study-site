
// MR AHMED ENGLISH
// Main JavaScript File

const grades = [
  { name: "الصف الأول الابتدائي", type: "primary", icon: "📘" },
  { name: "الصف الثاني الابتدائي", type: "primary", icon: "📗" },
  { name: "الصف الثالث الابتدائي", type: "primary", icon: "📙" },
  { name: "الصف الرابع الابتدائي", type: "primary", icon: "📕" },
  { name: "الصف الخامس الابتدائي", type: "primary", icon: "📚" },
  { name: "الصف السادس الابتدائي", type: "primary", icon: "🎓" },

  { name: "الصف الأول الإعدادي", type: "preparatory", icon: "📘" },
  { name: "الصف الثاني الإعدادي", type: "preparatory", icon: "📗" },
  { name: "الصف الثالث الإعدادي", type: "preparatory", icon: "🎓" },

  { name: "الصف الأول الثانوي", type: "secondary", icon: "📖" },
  { name: "الصف الثاني الثانوي", type: "secondary", icon: "📚" },
  { name: "الصف الثالث الثانوي", type: "secondary", icon: "🏆" }
];

const gradesGrid = document.getElementById("gradesGrid");

// Create grade cards
function displayGrades(filter = "all") {

  gradesGrid.innerHTML = "";

  const filteredGrades = grades.filter(grade => {
    return filter === "all" || grade.type === filter;
  });

  filteredGrades.forEach((grade, index) => {

    const card = document.createElement("article");
    card.className = "grade-card";

    card.innerHTML = `
      <div class="grade-icon">${grade.icon}</div>

      <h3>${grade.name}</h3>

      <p>
        تعلم اللغة الإنجليزية مع مستر أحمد
        من خلال الدروس والتدريبات.
      </p>

      <a href="#about"
         class="grade-link"
         aria-label="معرفة المزيد عن ${grade.name}">
        <span>ابدأ التعلم</span>
        <span>←</span>
      </a>
    `;

    gradesGrid.appendChild(card);
  });
}

// Initial display
displayGrades();

// Grade filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    displayGrades(selectedFilter);

  });

});

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", () => {

  navigation.classList.toggle("open");

  menuBtn.textContent =
    navigation.classList.contains("open") ? "✕" : "☰";

});

// Close mobile menu after clicking a link
navigation.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navigation.classList.remove("open");
    menuBtn.textContent = "☰";

  });

});

// Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 350) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Reveal cards on scroll
const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.1
});

function observeCards() {

  document.querySelectorAll(
    ".grade-card, .feature-card"
  ).forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity .5s ease, transform .5s ease";

    observer.observe(card);

  });

}

observeCards();

// Observe newly displayed grade cards
const gradeObserver = new MutationObserver(() => {
  observeCards();
});

gradeObserver.observe(gradesGrid, {
  childList: true
});

console.log("MR AHMED ENGLISH PLATFORM READY!");
