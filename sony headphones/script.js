const prevBtn = document.querySelector(".navigation-btns .prev-btn");
const nextBtn = document.querySelector(".navigation-btns .next-btn");
const headphoneImages = document.querySelectorAll(
  ".title-wrapper .headphone-image",
);
const colorPanelBtns = document.querySelectorAll(".color-panel .btn");
const variantCards = document.querySelectorAll(".variant-panel .variant-card");
const heading = document.querySelectorAll(".headphone-content h2");
const description = document.querySelectorAll(".headphone-description p");
const loader = document.querySelector(".site-loader");
const loaderLogo = document.querySelector(".site-loader .logo");
const menuBtn = document.querySelector(".site-header .menu-btn");
const navBar = document.querySelector(".site-main .navbar");

let currentIdx = 0;

const colors = ["#1E3A4D", "#444648", "#1E1F20"];

const updateLayout = () => {
  headphoneImages.forEach((img, imgIdx) => {
    img.classList.toggle("active", currentIdx === imgIdx);
    document.documentElement.style.setProperty(
      "--bg-color",
      colors[currentIdx],
    );
  });
  colorPanelBtns.forEach((btn, btnIdx) => {
    btn.classList.toggle("active", currentIdx === btnIdx);
  });
  variantCards.forEach((card, cardIdx) => {
    card.classList.toggle("active", currentIdx === cardIdx);
  });
  heading.forEach((heading, headingIdx) => {
    heading.classList.toggle("active", currentIdx === headingIdx);
    heading.style.maxHeight = null;
    if (currentIdx === headingIdx) {
      heading.style.maxHeight = heading.scrollHeight + "px";
    }
  });
  description.forEach((des, desIdx) => {
    des.classList.toggle("active", currentIdx === desIdx);
    des.style.maxHeight = null;
    if (currentIdx === desIdx) {
      des.style.maxHeight = des.scrollHeight + "px";
    }
  });
};

prevBtn.addEventListener("click", () => {
  currentIdx =
    (currentIdx - 1 + headphoneImages.length) % headphoneImages.length;
  updateLayout();
});

nextBtn.addEventListener("click", () => {
  currentIdx = (currentIdx + 1) % headphoneImages.length;
  updateLayout();
});

const siteLoaderLogo = () => {
  loaderLogo.style.clipPath = "inset(0 0 100% 0)";
  loaderLogo.style.webkitClipPath = "inset(0 0 100% 0)";
};

const siteLoader = () => {
  loader.style.clipPath = "inset(0 0 100% 0)";
};

const cardLayoutShifting = () => {
  const mm = window.matchMedia("(min-width: 768px)");
  if (mm.matches) {
    variantCards.forEach((card, cardIdx) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const viewportCenter = window.innerWidth / 2;
      const leftFromCenter = Math.floor(cardCenter - viewportCenter);
      document.documentElement.style.setProperty(
        `--right`,
        leftFromCenter + 2 + "px",
      );
    });
  } else {
    variantCards.forEach((card) => {
      card.style.removeProperty("--right");
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  updateLayout();
  requestAnimationFrame(() => {
    setTimeout(siteLoaderLogo, 500);
    setTimeout(siteLoader, 1500);
  });
  const leftFromMenuBtn = menuBtn.getBoundingClientRect().left;
  const bottomFromMenuBtn = menuBtn.getBoundingClientRect().bottom;
  navBar.style.transform = `translate(${leftFromMenuBtn}px,${bottomFromMenuBtn + 10}px)`;
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    navBar.classList.toggle("active");
  });

  document.body.addEventListener("click", () => {
    navBar.classList.remove("active");
  });
});
window.addEventListener("load", cardLayoutShifting);
window.addEventListener("resize", () => {
  updateLayout();
  cardLayoutShifting();
});
