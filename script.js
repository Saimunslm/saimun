/* ============================================================
   এখানেই আপনার সব তথ্য বদলান — পুরো সাইটে অটো আপডেট হবে।
   Edit PROFILE below only. Everything else updates automatically.
   ============================================================ */
const PROFILE = {
  name: "Saimun Islam",
  fullName: "Saimun Islam",
  fatherName: "Robiul Islam",
  motherName: "Lovely Begum",
  role: "IT Officer & Graphics Designer",
  profession: "IT Officer & Graphics Designer",
  tagline: "সৃজনশীল ডিজাইন, পেশাদার পরিচিতি",
  dob: "28 January 1998", // জন্ম তারিখ (CV থেকে)
  age: "28 years",        // বয়স (Dec 2026 অনুযায়ী)
  height: "—",            // উচ্চতা — CV তে নেই, আপনি দিলে বসাবো
  weight: "—",            // ওজন — CV তে নেই, আপনি দিলে বসাবো
  bloodGroup: "B+",       // রক্তের গ্রুপ (CV থেকে)
  religion: "Islam",      // ধর্ম (CV থেকে)
  nationality: "Bangladeshi (by birth)",
  maritalStatus: "Unmarried", // বৈবাহিক অবস্থা (CV থেকে)
  education: "Diploma in Engineering (Computer Technology), Magura Polytechnic Institute — 2019", // শিক্ষাগত যোগ্যতা (CV থেকে)
  experience: "IT Officer — 6+ years (since 2019)", // অভিজ্ঞতা (CV থেকে)
  address: "Sector-3, Uttara, Dhaka-1230", // বর্তমান ঠিকানা (CV থেকে)
  addressShort: "Sector-3, Uttara, Dhaka-1230", // contact section-এ দেখানো ঠিকানা
  permanentAddress: "Vill: Chapali, P.O: Naldanga-7350, P.S: Kaliganj, Dist: Jhenaidah", // স্থায়ী ঠিকানা (CV থেকে)
  phone: "01405-214575",
  phoneIntl: "8801405214575", // WhatsApp / call এর জন্য দেশের কোডসহ সংখ্যা
  email: "saimunslm@gmail.com",
  languages: "Bengali (High), English (Reading/Writing: High, Speaking: Medium)",
  // NOTE: National ID (CV তে আছে) গোপনীয় তথ্য — পাবলিক ওয়েবসাইটে ইচ্ছা করে বসানো হয়নি।
};

/* Skills: নাম ও শতাংশ (0-100) */
const SKILLS = [
  { name: "IT Support & Networking", level: 88 },
  { name: "Adobe Photoshop", level: 85 },
  { name: "Adobe Illustrator", level: 80 },
  { name: "MS Office (Word/Excel/PowerPoint)", level: 90 },
  { name: "DaVinci Resolve", level: 75 },
  { name: "ERP (AgroERP24)", level: 80 },
];

/* ================= কোডের বাকি অংশ (বদলানোর দরকার নেই) ================= */
(function () {
  "use strict";

  // 1) PROFILE থেকে সাইট ভরা
  document.querySelectorAll("[data-i]").forEach((el) => {
    const key = el.getAttribute("data-i");
    if (PROFILE[key] != null) el.textContent = PROFILE[key];
  });
  document.querySelectorAll("[data-i-link]").forEach((el) => {
    const key = el.getAttribute("data-i-link");
    if (key === "phone") el.href = "tel:+" + PROFILE.phoneIntl;
    if (key === "email") el.href = "mailto:" + PROFILE.email;
  });
  document.title = PROFILE.name + " — " + PROFILE.role + " | Portfolio & Biodata";
  const wa = document.getElementById("waFloat");
  if (wa) wa.href = "https://wa.me/" + PROFILE.phoneIntl;

  // 1b) ছবি লোড হলে placeholder লুকান (না হলে দুটো বক্স দেখাবে)
  const profileImg = document.getElementById("profileImg");
  const photoPlaceholder = document.getElementById("photoPlaceholder");
  if (profileImg && photoPlaceholder) {
    const hidePlaceholder = () => (photoPlaceholder.style.display = "none");
    if (profileImg.complete && profileImg.naturalWidth > 0) hidePlaceholder();
    else profileImg.addEventListener("load", hidePlaceholder);
  }

  // 2) Skills bars
  const skillsList = document.getElementById("skillsList");
  if (skillsList) {
    skillsList.innerHTML = SKILLS.map(
      (s) =>
        '<li><span class="skill-top"><span>' + s.name + "</span><em>" + s.level + "%</em></span>" +
        '<span class="bar"><i data-level="' + s.level + '"></i></span></li>'
    ).join("");
  }

  // 3) Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // 4) Reveal on scroll + skill bars + counters
  const animateSkills = () => {
    document.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.level + "%"));
  };
  const animateCounters = () => {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1200, 1);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  let countersDone = false;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        if (e.target.querySelector(".bar i")) animateSkills();
        if (!countersDone && (e.target.querySelector("[data-count]") || e.target.hasAttribute("data-count"))) {
          countersDone = true;
          animateCounters();
        }
        io.unobserve(e.target);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 5) Portfolio filter
  const filters = document.querySelectorAll(".filter");
  const works = document.querySelectorAll(".work");
  const emptyNote = document.getElementById("emptyNote");
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const f = btn.dataset.filter;
      let visible = 0;
      works.forEach((w) => {
        const show = f === "all" || w.dataset.cat === f;
        w.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      if (emptyNote) emptyNote.hidden = visible !== 0;
    })
  );

  // 6) Lightbox (কাজে ক্লিক করলে বড় হয়ে দেখাবে)
  const lb = document.getElementById("lightbox");
  const lbArt = document.getElementById("lbArt");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbClose = document.getElementById("lbClose");
  let lastFocus = null;
  const openLb = (card) => {
    const art = card.querySelector(".art");
    if (!art || !lb) return;
    lastFocus = document.activeElement;
    lbArt.innerHTML = "";
    const clone = art.cloneNode(true);
    clone.classList.remove("art");
    clone.classList.add("art");
    lbArt.appendChild(clone);
    lbTitle.textContent = card.dataset.title || "";
    lbDesc.textContent = card.dataset.desc || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  };
  const closeLb = () => {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  works.forEach((w) => {
    w.addEventListener("click", () => openLb(w));
    w.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(w); }
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLb);
  if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // 6b) Gallery — card stack (tasher bundle): swipe korle uporer card side-e jay, pichoner ta ashe
  const stack = document.getElementById("cardStack");
  if (stack) {
    const cards = Array.from(stack.querySelectorAll(".stack-card"));
    const counter = document.getElementById("stackCounter");
    const total = cards.length;
    let current = 0;
    let animating = false;

    const assignDeck = () => {
      cards.forEach((card, i) => {
        const offset = (i - current + total) % total;
        card.classList.toggle("is-top", offset === 0);
        card.classList.toggle("is-second", offset === 1);
        card.classList.toggle("is-third", offset === 2);
        card.classList.toggle("is-fourth", offset === 3);
        card.classList.toggle("is-behind", offset > 3);
      });
      if (counter) counter.textContent = current + 1 + " / " + total;
    };

    const topCard = () => cards[current];

    const goNext = (side) => {
      if (animating || total < 2) return;
      animating = true;
      const top = topCard();
      top.style.transform = "";
      top.classList.remove("is-dragging");
      top.classList.add(side === "right" ? "exit-right" : "exit-left");
      setTimeout(() => {
        top.classList.remove("exit-left", "exit-right");
        current = (current + 1) % total;
        assignDeck();
        animating = false;
      }, 500);
    };

    const goPrev = () => {
      if (animating || total < 2) return;
      animating = true;
      current = (current - 1 + total) % total;
      assignDeck();
      const top = topCard();
      top.classList.add("enter-left");
      setTimeout(() => {
        top.classList.remove("enter-left");
        animating = false;
      }, 500);
    };

    // Drag / swipe (touch + mouse)
    let startX = null;
    stack.addEventListener("pointerdown", (e) => {
      if (animating) return;
      startX = e.clientX;
      topCard().classList.add("is-dragging");
      try { stack.setPointerCapture(e.pointerId); } catch (_) {}
    });
    stack.addEventListener("pointermove", (e) => {
      if (startX === null || animating) return;
      const dx = e.clientX - startX;
      topCard().style.transform = "translateX(" + dx + "px) rotate(" + dx / 24 + "deg)";
    });
    const endDrag = (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      const top = topCard();
      top.classList.remove("is-dragging");
      if (Math.abs(dx) > 70) {
        goNext(dx > 0 ? "right" : "left");
      } else {
        top.style.transform = "";
      }
    };
    stack.addEventListener("pointerup", endDrag);
    stack.addEventListener("pointercancel", endDrag);

    document.getElementById("stackNext")?.addEventListener("click", () => goNext("left"));
    document.getElementById("stackPrev")?.addEventListener("click", goPrev);
    stack.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goNext("left"); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    });

    assignDeck();
  }

  // 7) Contact form -> WhatsApp
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const text =
        "আসসালামু আলাইকুম, আমি " + (d.get("name") || "") + "।\n" +
        (d.get("reply") ? "যোগাযোগ: " + d.get("reply") + "\n" : "") +
        "বার্তা: " + (d.get("message") || "");
      if (formNote) formNote.textContent = "WhatsApp খুলছে…";
      window.open("https://wa.me/" + PROFILE.phoneIntl + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }

  // 8) Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
