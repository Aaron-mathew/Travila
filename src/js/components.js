// src/js/components.js
export function initTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((btn) => btn.classList.remove("active-tab", "bg-black", "text-white"));
      tab.classList.add("active-tab", "bg-black", "text-white");
      console.log(`Switched to ${tab.dataset.tab} tab`);
    });
  });
}
export function initHeroSlider() {
  const slides = [
    {
      bg: "./src/assets/images/hero-bg.jpg",
      title: "Unleash Your Wanderlust<br>Book Your Next Journey",
      desc: "Crafting Exceptional Journeys: Your Global Escape Planner. Seamless Travel, Extraordinary Adventures.",
    },
    {
      bg: "./src/assets/images/hero-bg2.jpg",
      title: "Adventure Awaits<br>Discover Hidden Paradises",
      desc: "Explore breathtaking destinations with comfort and style. Your adventure starts with Travila.",
    },
    {
      bg: "./src/assets/images/hero-bg3.jpg",
      title: "Luxury, Leisure, and Limitless Memories",
      desc: "Experience premium travel with curated tours and personalized itineraries crafted just for you.",
    },
  ];

  let current = 0;
  const heroSection = document.querySelector("section");
  const title = heroSection.querySelector("h1");
  const desc = heroSection.querySelector("p");
  const prevBtn = document.getElementById("prevHero");
  const nextBtn = document.getElementById("nextHero");

  function updateSlide(index) {
    const slide = slides[index];
    heroSection.style.backgroundImage = `url('${slide.bg}')`;
    title.innerHTML = slide.title;
    desc.textContent = slide.desc;
  }

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    updateSlide(current);
  });

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    updateSlide(current);
  });

  // Auto change every 6 seconds
  setInterval(() => {
    current = (current + 1) % slides.length;
    updateSlide(current);
  }, 6000);
}
