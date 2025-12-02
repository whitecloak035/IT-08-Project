// ============================
// 1. DOM 요소 선택
// ============================
const menuContainer = document.querySelector(".menu-container");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const darkToggleBtn = document.getElementById("dark-toggle");
const heroBtn = document.querySelector(".hero-btn");

// ============================
// 2. 메뉴 필터링
// ============================
function filterMenu(category) {
  const cards = menuContainer.querySelectorAll(".menu-card");
  cards.forEach(card => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
  initScrollAnimation(); // 필터링 후 애니메이션 재적용
}

// ============================
// 3. 필터 버튼 이벤트
// ============================
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterMenu(btn.dataset.category);
  });
});

// ============================
// 4. 다크 모드 토글
// ============================
if (localStorage.getItem("dark-mode") === "true") {
  document.body.classList.add("dark-mode");
}

darkToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("dark-mode", isDark);
});

// ============================
// 5. 히어로 버튼 스크롤
// ============================
heroBtn.addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

// ============================
// 6. 스크롤 애니메이션
// ============================
function initScrollAnimation() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".animate").forEach(el => observer.observe(el));
}

// ============================
// 7. 초기 필터링 & 애니메이션 적용
// ============================
filterMenu("all");
