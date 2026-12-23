const portfolioIndex = [
  { title: "Home - Trang chủ", category: "Trang chính", url: "index.html", keywords: "kylyp nguyễn lương công thành 12.1 esh quote" },
  { title: "About Me - Giới thiệu bản thân", category: "Trang chính", url: "about.html", keywords: "piano lập trình công nghệ học hỏi nhanh ielts 7.0 fpt y phạm ngọc thạch" },
  { title: "Academics - Tổng quan môn học", category: "Trang chính", url: "academics.html", keywords: "môn học dự án học tập" },
  { title: "Ngữ Văn - Dự án Văn học & Thần thoại", category: "Academics", url: "van.html", keywords: "văn ngữ văn tác phẩm phân tích poster" },
  { title: "ICT - AI - Ứng dụng Trí tuệ nhân tạo", category: "Academics", url: "ict-ai.html", keywords: "tin học lập trình ai trí tuệ nhân tạo python web" },
  { title: "STEM - Dự án Khoa học Kỹ thuật", category: "Academics", url: "stem.html", keywords: "stem kỹ thuật chế tạo tự động hóa cảm biến" },
  { title: "Hoá Học - Thực hành & Ứng dụng", category: "Academics", url: "hoa-hoc.html", keywords: "hóa học phản ứng thí nghiệm phân tử" },
  { title: "Sinh Học - Khám phá Sự sống & Y sinh", category: "Academics", url: "sinh-hoc.html", keywords: "sinh học tế bào di truyền y học" },
  { title: "Achievements & Activities - Thành tích", category: "Trang chính", url: "achievements.html", keywords: "giải thưởng hoạt động ngoại khóa chứng chỉ" },
  { title: "Reflections - Chiêm nghiệm hành trình", category: "Trang chính", url: "reflections.html", keywords: "cảm nhận bài học lớp 12 trưởng thành" },
  { title: "Contact - Thông tin liên hệ", category: "Trang chính", url: "contact.html", keywords: "email thanh.nguyen6@students.esh.edu.vn 0922251109" }
];

document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Inject Search Modal into body
  const modalHTML = `
    <div class="search-overlay" id="searchOverlay">
      <div class="search-box">
        <div class="search-input-wrap">
          <input type="text" id="searchInput" placeholder="Tìm kiếm môn học, dự án, kỹ năng (VD: AI, Piano, IELTS...)" />
          <button class="close-search" id="closeSearch">Đóng</button>
        </div>
        <div class="search-results" id="searchResults"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  const searchBtn = document.getElementById("openSearch");
  const searchOverlay = document.getElementById("searchOverlay");
  const closeSearch = document.getElementById("closeSearch");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  function renderResults(query = "") {
    const q = query.toLowerCase().trim();
    const filtered = portfolioIndex.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      searchResults.innerHTML = `<p style="color:#94a3b8; text-align:center; padding:12px;">Không tìm thấy nội dung phù hợp.</p>`;
      return;
    }

    searchResults.innerHTML = filtered.map(item => `
      <a href="${item.url}" class="search-item">
        <small>${item.category}</small>
        <strong>${item.title}</strong>
      </a>
    `).join("");
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      searchOverlay.classList.add("open");
      renderResults();
      setTimeout(() => searchInput.focus(), 100);
    });
  }

  closeSearch.addEventListener("click", () => searchOverlay.classList.remove("open"));
  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) searchOverlay.classList.remove("open");
  });
  searchInput.addEventListener("input", (e) => renderResults(e.target.value));

  // Image Slider for multi-photo cards (e.g., ict-ai.html)
  document.querySelectorAll(".img-slider").forEach(slider => {
    let slides = [];
    try {
      slides = JSON.parse(slider.dataset.slides || "[]");
    } catch (_) {
      return;
    }
    if (!slides.length) return;

    let index = 0;
    const img = slider.querySelector("img");
    const prevBtn = slider.querySelector(".prev");
    const nextBtn = slider.querySelector(".next");
    const counter = slider.querySelector(".slider-counter");
    const card = slider.closest(".glass-card");
    const caption = card ? card.querySelector(".slider-caption") : null;

    function render(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      const item = slides[index];
      if (img) {
        img.src = item.src;
        img.alt = item.caption || "";
      }
      if (caption && item.caption) caption.textContent = item.caption;
      if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
    }

    prevBtn?.addEventListener("click", () => render(index - 1));
    nextBtn?.addEventListener("click", () => render(index + 1));
    render(0);
  });
});