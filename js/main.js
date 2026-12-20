// カードの構造をテンプレートに集約し、データはテキストとして差し込む。
const projectList = document.querySelector("#project-list");
const projectTemplate = document.querySelector("#project-template");

function appendItems(list, items) {
  items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });
}

projects.forEach((project) => {
  const card = projectTemplate.content.cloneNode(true);
  const image = card.querySelector(".project-image");
  image.src = project.image;
  image.alt = project.imageAlt;
  image.loading = "lazy";
  card.querySelector("h3").textContent = project.title;
  card.querySelector(".project-summary").textContent = project.summary;
  card.querySelector(".project-purpose").textContent = project.purpose;
  card.querySelector("summary").setAttribute("aria-label", `${project.title}のプロジェクト詳細`);
  appendItems(card.querySelector(".tags"), project.technologies);
  appendItems(card.querySelector(".project-features"), project.features);

  // 公開情報と開発・運用の補足は、該当する実績だけに表示する。
  if (project.release) {
    const release = card.querySelector(".project-release");
    release.querySelector(".project-category").textContent = project.release.category;
    release.querySelector(".project-status").textContent = project.release.status;
    const date = release.querySelector("time");
    date.dateTime = project.release.date;
    date.textContent = project.release.dateLabel;
    release.hidden = false;

    const serviceLink = card.querySelector(".project-service");
    serviceLink.href = project.release.url;
    serviceLink.hidden = false;
  }

  if (project.contributions) {
    const contributions = card.querySelector(".project-contributions");
    appendItems(contributions.querySelector("ul"), project.contributions);
    contributions.hidden = false;
  }

  projectList.append(card);
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
const navLinks = [...nav.querySelectorAll("a")];
const mobileLayout = window.matchMedia("(max-width: 44rem)");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  nav.hidden = mobileLayout.matches && !open;
}

function syncMenuLayout() {
  // 画面幅が変わっても、フォーカスを非表示の要素に残さない。
  const focusInMenu = nav.contains(document.activeElement);
  const focusOnToggle = document.activeElement === menuToggle;
  menuToggle.hidden = !mobileLayout.matches;
  setMenu(false);
  if (mobileLayout.matches && focusInMenu) menuToggle.focus();
  if (!mobileLayout.matches && focusOnToggle) navLinks[0].focus();
}

syncMenuLayout();
mobileLayout.addEventListener("change", syncMenuLayout);
menuToggle.addEventListener("click", () => setMenu(nav.hidden));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobileLayout.matches || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  // リンク先にフォーカスを移し、Tabキーで移動先から操作を続けられるようにする。
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  setMenu(false);
});

const navSections = navLinks.map((link) => document.querySelector(link.hash));
let navFrame = 0;

function updateCurrentSection() {
  navFrame = 0;
  // ヘッダー直下にある目次対象を現在地とする。
  const position = document.querySelector(".site-header").offsetHeight + 28;
  let current = 0;
  navSections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= position) current = index;
  });

  const atBottom = window.scrollY > 0 &&
    Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = navLinks.length - 1;

  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleNavUpdate() {
  if (!navFrame) navFrame = window.requestAnimationFrame(updateCurrentSection);
}

updateCurrentSection();
window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
window.addEventListener("resize", scheduleNavUpdate);
window.addEventListener("pageshow", scheduleNavUpdate);

// コンテンツは初めから読める状態にし、画面に入ったカードなどに一度だけ動きをつける。
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
}
