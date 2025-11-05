// /* ---------------------------
//    Carousel (Hero) - START
//    - defaultIndex: start from slide 1 (second slide)
//    - gentle transition and indicators
// ----------------------------*/
// const Carousel = (function () {
//   const container = document.querySelector(".carousel");
//   const slidesWrap = container.querySelector(".slides");
//   const slides = Array.from(container.querySelectorAll(".slide"));
//   const prevBtn = container.querySelector(".carousel-arrow.prev");
//   const nextBtn = container.querySelector(".carousel-arrow.next");
//   const indicatorsWrap = container.querySelector(".carousel-indicators");

//   // configuration
//   const defaultIndex = 1; // start at second slide (index 1)
//   const intervalMs = 8000; // 8 seconds
//   const transitionMs = 1000; // 1 second (matches CSS)

//   let currentIndex = defaultIndex;
//   let autoTimer = null;
//   let dots = [];

//   function init() {
//     // create indicators
//     slides.forEach((_, i) => {
//       const btn = document.createElement("button");
//       btn.type = "button";
//       btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
//       btn.addEventListener("click", () => goTo(i));
//       indicatorsWrap.appendChild(btn);
//     });
//     dots = Array.from(indicatorsWrap.children);

//     // set initial render
//     render();

//     // attach events
//     nextBtn.addEventListener("click", () => {
//       next();
//       resetAuto();
//     });
//     prevBtn.addEventListener("click", () => {
//       prev();
//       resetAuto();
//     });

//     startAuto();
//   }

//   function render() {
//     // safe clamp and translate
//     currentIndex =
//       ((currentIndex % slides.length) + slides.length) % slides.length;
//     slidesWrap.style.transition = `transform ${transitionMs}ms cubic-bezier(.2,.9,.2,1)`;
//     slidesWrap.style.transform = `translateX(-${currentIndex * 100}%)`;

//     // update indicators
//     dots.forEach((d) => d.classList.remove("active"));
//     if (dots[currentIndex]) dots[currentIndex].classList.add("active");
//   }

//   function goTo(i) {
//     currentIndex = i;
//     render();
//   }

//   function next() {
//     currentIndex = currentIndex + 1;
//     render();
//   }

//   function prev() {
//     currentIndex = currentIndex - 1;
//     render();
//   }

//   function startAuto() {
//     stopAuto();
//     autoTimer = setInterval(() => {
//       next();
//     }, intervalMs);
//   }

//   function stopAuto() {
//     if (autoTimer) {
//       clearInterval(autoTimer);
//       autoTimer = null;
//     }
//   }

//   function resetAuto() {
//     stopAuto();
//     startAuto();
//   }

//   return {
//     init,
//     goTo,
//     next,
//     prev,
//     startAuto,
//     stopAuto,
//   };
// })();

// /* ---------------------------
//    Testimonials - simple rotate
// ----------------------------*/
// const Testimonials = (function () {
//   const items = document.querySelectorAll(".testimonial");
//   const prev = document.querySelector(".test-controls .prev");
//   const next = document.querySelector(".test-controls .next");
//   let index = 0;
//   let timer = null;
//   const rotateMs = 6000;

//   function show(i) {
//     items.forEach((it) => it.classList.remove("active"));
//     items[i].classList.add("active");
//   }

//   function init() {
//     // start from 0
//     index = 0;
//     show(index);

//     prev.addEventListener("click", () => {
//       index = (index - 1 + items.length) % items.length;
//       show(index);
//     });
//     next.addEventListener("click", () => {
//       index = (index + 1) % items.length;
//       show(index);
//     });

//     timer = setInterval(() => {
//       index = (index + 1) % items.length;
//       show(index);
//     }, rotateMs);
//   }

//   return { init };
// })();

// /* ---------------------------
//    Modal Greeting (simple + localStorage)
// ----------------------------*/
// const ModalGreeting = (function () {
//   const modal = document.getElementById("welcomeModal");
//   const modalForm = document.getElementById("modalForm");
//   const modalName = document.getElementById("modalName");
//   const modalCloseBtn = modal.querySelector(".modal-close");
//   const modalSkip = document.getElementById("modalSkip");
//   const greetingElem = document.getElementById("greeting");

//   const storageKey = "yahya_visitor_name";

//   function openModal() {
//     modal.setAttribute("aria-hidden", "false");
//     document.body.style.overflow = "hidden";
//     modalName.focus();
//   }
//   function closeModal() {
//     modal.setAttribute("aria-hidden", "true");
//     document.body.style.overflow = "";
//   }

//   function init() {
//     const saved = localStorage.getItem(storageKey);
//     if (saved) {
//       greetingElem.textContent = `Hi, ${saved}`;
//     } else {
//       // show first time with slight delay to improve perceived load
//       setTimeout(openModal, 500);
//     }

//     modalForm.addEventListener("submit", (e) => {
//       e.preventDefault();
//       const name = modalName.value.trim();
//       if (!name) {
//         modalName.focus();
//         return;
//       }
//       localStorage.setItem(storageKey, name);
//       greetingElem.textContent = `Hi, ${name}`;
//       closeModal();
//     });

//     modalCloseBtn.addEventListener("click", closeModal);
//     modalSkip.addEventListener("click", () => {
//       greetingElem.textContent = `Hi, Guest`;
//       closeModal();
//     });

//     // close on esc
//     document.addEventListener("keydown", (e) => {
//       if (e.key === "Escape") closeModal();
//     });
//   }

//   return { init };
// })();

// /* ---------------------------
//    Contact form validation (no alert)
// ----------------------------*/
// const ContactForm = (function () {
//   const form = document.getElementById("messageForm");
//   const status = document.getElementById("formStatus");

//   function escapeHtml(s) {
//     return s.replace(
//       /[&<>"']/g,
//       (c) =>
//         ({
//           "&": "&amp;",
//           "<": "&lt;",
//           ">": "&gt;",
//           '"': "&quot;",
//           "'": "&#39;",
//         }[c])
//     );
//   }

//   function init() {
//     form.addEventListener("submit", (e) => {
//       e.preventDefault();
//       const name = document.getElementById("namaku").value.trim();
//       const email = document.getElementById("email").value.trim();
//       const msg = document.getElementById("msg").value.trim();

//       if (!name || !email || !msg) {
//         status.textContent = "⚠️ Mohon isi semua form dengan benar.";
//         status.style.color = "#c2430cff";
//         return;
//       }

//       const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!re.test(email)) {
//         status.textContent = "⚠️ Email tidak valid.";
//         status.style.color = "#c2410c";
//         return;
//       }

//       // sukses: tampilkan ringkasan
//       status.style.color = "#0f5132";
//       status.innerHTML = `✅ Terima kasih, <strong>${escapeHtml(
//         name
//       )}</strong>! Pesan Anda telah kami terima. Kami akan menghubungi melalui <em>${escapeHtml(
//         email
//       )}</em>.`;

//       form.reset();
//       localStorage.setItem("yahya_visitor_name", name);

//       // update greeting instantly if exists
//       const greeting = document.getElementById("greeting");
//       if (greeting) greeting.textContent = `Hi, ${name}`;
//     });
//   }

//   return { init };
// })();

// /* ---------------------------
//    Navbar active link on scroll
// ----------------------------*/
// const NavHighlighter = (function () {
//   const sections = document.querySelectorAll("main section[id], #home");
//   const navLinks = document.querySelectorAll(".nav-link");

//   function activate() {
//     const scrollY = window.scrollY + 160; // offset for header
//     sections.forEach((sec) => {
//       const top = sec.offsetTop;
//       const height = sec.offsetHeight;
//       const id = sec.getAttribute("id");
//       if (scrollY >= top && scrollY < top + height) {
//         navLinks.forEach((link) => link.classList.remove("active"));
//         const link = document.querySelector(`.nav-link[href="#${id}"]`);
//         if (link) link.classList.add("active");
//       }
//     });
//   }

//   function init() {
//     window.addEventListener("scroll", activate, { passive: true });
//     // initial run
//     activate();
//   }

//   return { init };
// })();

// /* ---------------------------
//    Small UI helpers (nav toggle, CTA)
// ----------------------------*/
// const UI = (function () {
//   function init() {
//     const navToggle = document.getElementById("navToggle");
//     const navLinks = document.querySelector(".nav-links");
//     navToggle.addEventListener("click", () => {
//       const shown = navLinks.style.display === "flex";
//       navLinks.style.display = shown ? "" : "flex";
//     });

//     document.getElementById("cta-visit").addEventListener("click", () => {
//       document
//         .querySelector("#portfolio")
//         .scrollIntoView({ behavior: "smooth" });
//     });
//   }
//   return { init };
// })();

// /* ---------------------------
//    Initialize everything on DOMContentLoaded
// ----------------------------*/
// document.addEventListener("DOMContentLoaded", function () {
//   // init modules in order
//   Carousel.init();
//   Testimonials.init();
//   ModalGreeting.init();
//   ContactForm.init();
//   NavHighlighter.init();
//   UI.init();
// });

/* ---------------------------
   Carousel (Hero)
----------------------------*/
const Carousel = (function () {
  const container = document.querySelector(".carousel");
  const slidesWrap = container.querySelector(".slides");
  const slides = Array.from(container.querySelectorAll(".slide"));
  const prevBtn = container.querySelector(".carousel-arrow.prev");
  const nextBtn = container.querySelector(".carousel-arrow.next");
  const indicatorsWrap = container.querySelector(".carousel-indicators");

  const defaultIndex = 1;
  const intervalMs = 8000;
  const transitionMs = 1000;

  let currentIndex = defaultIndex;
  let autoTimer = null;
  let dots = [];

  function init() {
    slides.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
      btn.addEventListener("click", () => goTo(i));
      indicatorsWrap.appendChild(btn);
    });
    dots = Array.from(indicatorsWrap.children);

    render();

    nextBtn.addEventListener("click", () => {
      next();
      resetAuto();
    });
    prevBtn.addEventListener("click", () => {
      prev();
      resetAuto();
    });

    startAuto();
  }

  function render() {
    currentIndex =
      ((currentIndex % slides.length) + slides.length) % slides.length;
    slidesWrap.style.transition = `transform ${transitionMs}ms cubic-bezier(.2,.9,.2,1)`;
    slidesWrap.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((d) => d.classList.remove("active"));
    if (dots[currentIndex]) dots[currentIndex].classList.add("active");
  }

  function goTo(i) {
    currentIndex = i;
    render();
  }
  function next() {
    currentIndex++;
    render();
  }
  function prev() {
    currentIndex--;
    render();
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => next(), intervalMs);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }
  function resetAuto() {
    stopAuto();
    startAuto();
  }

  return { init };
})();

/* ---------------------------
   Testimonials Rotate
----------------------------*/
const Testimonials = (function () {
  const items = document.querySelectorAll(".testimonial");
  const prev = document.querySelector(".test-controls .prev");
  const next = document.querySelector(".test-controls .next");
  let index = 0;
  const rotateMs = 6000;

  function show(i) {
    items.forEach((it) => it.classList.remove("active"));
    items[i].classList.add("active");
  }

  function init() {
    index = 0;
    show(index);

    prev.addEventListener("click", () => {
      index = (index - 1 + items.length) % items.length;
      show(index);
    });
    next.addEventListener("click", () => {
      index = (index + 1) % items.length;
      show(index);
    });

    setInterval(() => {
      index = (index + 1) % items.length;
      show(index);
    }, rotateMs);
  }

  return { init };
})();

/* ---------------------------
   Modal Greeting
----------------------------*/
const ModalGreeting = (function () {
  const modal = document.getElementById("welcomeModal");
  const modalForm = document.getElementById("modalForm");
  const modalName = document.getElementById("modalName");
  const modalCloseBtn = modal.querySelector(".modal-close");
  const modalSkip = document.getElementById("modalSkip");
  const greetingElem = document.getElementById("greeting");
  const storageKey = "yahya_visitor_name";

  function openModal() {
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalName.focus();
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function init() {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      greetingElem.textContent = `Hi, ${saved}`;
    } else {
      setTimeout(openModal, 500);
    }

    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = modalName.value.trim();
      if (!name) {
        modalName.focus();
        return;
      }
      localStorage.setItem(storageKey, name);
      greetingElem.textContent = `Hi, ${name}`;
      closeModal();
    });

    modalCloseBtn.addEventListener("click", closeModal);
    modalSkip.addEventListener("click", () => {
      greetingElem.textContent = `Hi, Guest`;
      closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  return { init };
})();

/* ---------------------------
   Contact form → WhatsApp Redirect
----------------------------*/
const ContactForm = (function () {
  const form = document.getElementById("messageForm");
  const waNumber = "6289514557006";

  function init() {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("namaku").value.trim();
      const contact = document.getElementById("email").value.trim();
      const msg = document.getElementById("msg").value.trim();

      if (!name || !contact || !msg) {
        alert("Mohon isi semua data sebelum mengirim pesan 😊");
        return;
      }

      const text =
        `Halo JihanModiste! 👋%0A%0A` +
        `Saya ingin memesan baju adat.%0A` +
        `Berikut detail saya:%0A%0A` +
        `👤 Nama: ${encodeURIComponent(name)}%0A` +
        `📞 Kontak: ${encodeURIComponent(contact)}%0A` +
        `📝 Acara & Tanggal: ${encodeURIComponent(msg)}%0A%0A` +
        `Terima kasih!`;

      const waLink = `https://wa.me/${waNumber}?text=${text}`;
      window.open(waLink, "_blank");
      form.reset();
    });
  }

  return { init };
})();

/* ---------------------------
   Navbar active link on scroll
----------------------------*/
const NavHighlighter = (function () {
  const sections = document.querySelectorAll("main section[id], #home");
  const navLinks = document.querySelectorAll(".nav-link");

  function activate() {
    const scrollY = window.scrollY + 160;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => link.classList.remove("active"));
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) link.classList.add("active");
      }
    });
  }

  function init() {
    window.addEventListener("scroll", activate, { passive: true });
    activate();
  }

  return { init };
})();

/* ---------------------------
   UI Helpers (nav toggle, CTA)
----------------------------*/
const UI = (function () {
  const waNumber = "6289514557006";

  function init() {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.querySelector(".nav-links");
    navToggle.addEventListener("click", () => {
      const shown = navLinks.style.display === "flex";
      navLinks.style.display = shown ? "" : "flex";
    });

    // Ubah CTA agar langsung ke WhatsApp
    const cta = document.getElementById("cta-visit");
    cta.addEventListener("click", () => {
      const waLink = `https://wa.me/${waNumber}?text=Halo%20JihanModiste!%20Saya%20ingin%20menyewa%20baju%20adat.%20Mohon%20informasinya.`;
      window.open(waLink, "_blank");
    });
  }

  return { init };
})();

/* ---------------------------
   Initialize Everything
----------------------------*/
document.addEventListener("DOMContentLoaded", function () {
  Carousel.init();
  Testimonials.init();
  ModalGreeting.init();
  ContactForm.init();
  NavHighlighter.init();
  UI.init();
});
