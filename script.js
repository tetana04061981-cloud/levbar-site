
(function () {
  function initLevBar() {
    // =========================
    // МЕНЮ ТА ЦІНИ
    // =========================

    const foodMenu = {
      panini: {
        title: "КЛАСИЧНІ ПАНІНІ",
        items: [
          ["Паніні Цезар", 130],
          ["Паніні з ковбасками", 130],
          ["Паніні з салямі та пепероні", 130],
          ["Паніні телятина рублена", 130],
          ["Паніні томлена свинина BBQ", 130]
        ]
      },
      premium: {
        title: "PREMIUM ПАНІНІ",
        items: [
          ["Телятина Camembert", 150],
          ["Бекон Barbecue", 150],
          ["Курка Brie", 150],
          ["Яловичина та халапеньйо", 150]
        ]
      },
      burgers: {
        title: "БУРГЕРИ",
        items: [
          ["Чизбургер «Яловичий»", 100],
          ["EGG бургер зі свининою", 100],
          ["Бургер курячий", 90],
          ["Бургер зі свининою", 90]
        ]
      },
      sandwiches: {
        title: "СЕНДВІЧІ",
        items: [
          ["З телятиною рубленою", 120],
          ["З томленою свининою BBQ", 120],
          ["З куркою Цезар", 120],
          ["З шинкою та Чедером", 120],
          ["Із салямі та фетою", 120],
          ["Чотири сири", 120]
        ]
      },
      hotdogs: {
        title: "ХОТ-ДОГИ",
        items: [
          ["Класичний хот-дог", 90],
          ["Американський хот-дог", 130],
          ["Французький хот-дог", 130]
        ]
      }
    };

    const drinksMenu = {
      tea: {
        title: "ЧАЙ",
        items: [
          ["Зелений лотос", 45],
          ["Перлина Фудзіями", 45],
          ["Ройбуш ягідний", 40],
          ["Улун Годжі", 40],
          ["Улун молочний", 40],
          ["Чай Каскара", 40],
          ["Пуер із вишнею", 40],
          ["Пуер із полуницею", 40],
          ["Чорний Ассам", 40]
        ]
      },
      teaTwo: {
        title: "ЧАЙ НА ДВОХ · 500 МЛ",
        items: [
          ["Грушевий", 85],
          ["Вишневий", 80],
          ["Журавлинний", 90],
          ["Яблучний", 80],
          ["Цитрусово-мандариновий", 85]
        ]
      },
      punch: {
        title: "ПУНШІ",
        items: [
          ["Яблучний", 45],
          ["Вишневий", 45],
          ["Апельсиновий", 45]
        ]
      },
      special: {
        title: "ЕКСКЛЮЗИВНІ НАПОЇ",
        items: [
          ["Шотландський чай", 50],
          ["Кава «Хмаринка»", 45],
          ["Кава з карамеллю та корицею", 45],
          ["Гарячий сидр із прянощами", 60]
        ]
      }
    };

    // =========================
    // ВІДОБРАЖЕННЯ МЕНЮ
    // =========================

    function showMenu(section, key) {
      const menu = section === "food"
        ? foodMenu[key]
        : drinksMenu[key];

      const details = document.getElementById(
        section === "food" ? "foodDetails" : "drinksDetails"
      );

      const content = document.getElementById(
        section === "food" ? "foodContent" : "drinksContent"
      );

      if (!menu || !details || !content) {
        console.error("Не знайдено меню:", section, key);
        return;
      }

      content.innerHTML = `
        <div class="menu-list">
          <h3>${menu.title}</h3>
          ${menu.items.map(item => `
            <div class="menu-item">
              <span>${item[0]}</span>
              <strong>${item[1]} грн</strong>
            </div>
          `).join("")}
        </div>
      `;

      details.classList.add("visible");
      details.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    document.querySelectorAll(".category-card").forEach(button => {
      button.addEventListener("click", function () {
        const section = this.dataset.section;
        const key = this.dataset.menu;
        showMenu(section, key);
      });
    });

    // =========================
    // КНОПКИ НАЗАД
    // =========================

    document.querySelectorAll(".back-button").forEach(button => {
      button.addEventListener("click", function () {
        const section = this.dataset.back;
        const details = document.getElementById(
          section === "food" ? "foodDetails" : "drinksDetails"
        );

        if (details) {
          details.classList.remove("visible");

          const sectionElement = document.getElementById(section);
          if (sectionElement) {
            sectionElement.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          }
        }
      });
    });

    // =========================
    // СЛАЙД-ШОУ
    // =========================

    const slides = Array.from(document.querySelectorAll(".slide"));
    const dots = Array.from(document.querySelectorAll(".slider-dots .dot"));

    let currentSlide = 0;
    let sliderTimer = null;

    function showSlide(index) {
      if (!slides.length) return;

      currentSlide = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });
    }

    function startSlider() {
      clearInterval(sliderTimer);

      if (slides.length > 1) {
        sliderTimer = setInterval(() => {
          showSlide(currentSlide + 1);
        }, 7000);
      }
    }

    const prevButton = document.getElementById("prevSlide");
    const nextButton = document.getElementById("nextSlide");

    if (prevButton) {
      prevButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startSlider();
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startSlider();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startSlider();
      });
    });

    showSlide(0);
    startSlider();

    // =========================
    // МОБІЛЬНЕ МЕНЮ
    // =========================

    const navToggle = document.getElementById("navToggle");
    const nav = document.getElementById("nav");

    if (navToggle && nav) {
      navToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
      });

      nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");
        });
      });
    }

    // =========================
    // ПЕРЕВІРКА ЗОБРАЖЕНЬ
    // =========================

    document.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", () => {
        console.warn("Не завантажилося зображення:", img.src);
      });
    });

    console.log("LEV BAR: JavaScript успішно запущений.");
    console.log("Знайдено слайдів:", slides.length);
    console.log("Знайдено категорій:", document.querySelectorAll(".category-card").length);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLevBar);
  } else {
    initLevBar();
  }
})();
