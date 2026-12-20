/**
 * Student Portal UI Demo — UI Hydration & Side-Menu Interactions
 */
(function () {
  "use strict";

  const ICONS = window.PORTAL_ICONS || {};

  // 1. Inject exact SVG icons into placeholders
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const key = el.getAttribute("data-icon");
    if (key.startsWith("gradPencil-")) {
      el.innerHTML = ICONS.gradPencil(key.split("-")[1]);
    } else if (key.startsWith("logfile-")) {
      el.innerHTML = ICONS.logfile(key.split("-")[1]);
    } else if (typeof ICONS[key] === "string") {
      el.innerHTML = ICONS[key];
    }
  });

  // 2. Push Side-Drawer Toggle (matches Image 4)
  const shell = document.getElementById("portalShell");
  const menuBtn = document.getElementById("menuToggleBtn");
  const backdrop = document.getElementById("drawerBackdrop");
  const sideDrawer = document.getElementById("sideDrawer");

  function setSidebarOpen(isOpen) {
    shell.classList.toggle("sidebar-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close side menu" : "Open side menu");
    sideDrawer.setAttribute("aria-hidden", String(!isOpen));
    backdrop.setAttribute("aria-hidden", String(!isOpen));
  }

  menuBtn.addEventListener("click", () => {
    const open = !shell.classList.contains("sidebar-open");
    setSidebarOpen(open);
  });

  backdrop.addEventListener("click", () => setSidebarOpen(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && shell.classList.contains("sidebar-open")) {
      setSidebarOpen(false);
    }
  });

  // 3. Lightweight toast feedback for interactive links & sidebar actions
  const toastEl = document.getElementById("portalToast");
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2200);
  }

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(el.getAttribute("data-toast"));
    });
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    showToast("Sign out clicked");
  });

  document.getElementById("passwordBtn").addEventListener("click", () => {
    showToast("Change password clicked");
  });

  // 4. Language toggle on the navy 'ع' button
  let isArabic = false;
  const langBtn = document.getElementById("langToggleBtn");
  const langBadge = document.getElementById("langBadge");
  const sidebarFaculty = document.getElementById("sidebarFaculty");
  const sidebarYear = document.getElementById("sidebarYear");
  const sidebarGreeting = document.getElementById("sidebarGreeting");
  const sidebarWelcome = document.getElementById("sidebarWelcome");

  const headerName = document.getElementById("headerName");
  const sidebarName = document.getElementById("sidebarName");

  langBtn.addEventListener("click", () => {
    isArabic = !isArabic;
    document.body.classList.toggle("lang-ar", isArabic);
    if (isArabic) {
      langBadge.textContent = "E";
      headerName.textContent = "Belal Mohamed Ramadan Mohamed";
      sidebarName.textContent = "Belal Mohamed Ramadan Mohamed";
      sidebarFaculty.innerHTML = "كلية علوم الحاسب<br />علوم الحاسب";
      sidebarYear.textContent = "الفرقة الثانية |";
      sidebarGreeting.textContent = "تحية الجامعة";
      sidebarWelcome.textContent = "أهلاً بك في بوابتك الجديدة";
      showToast("تم التبديل إلى العربية");
    } else {
      langBadge.textContent = "ع";
      headerName.textContent = "Belal Mohamed Ramadan Mohamed";
      sidebarName.textContent = "Belal Mohamed Ramadan Mohamed";
      sidebarFaculty.innerHTML = "Faculty of Computer Science<br />Computer Science";
      sidebarYear.textContent = "Sophomore |";
      sidebarGreeting.textContent = "University Greeting";
      sidebarWelcome.textContent = "Welcome In Your New Portal";
      showToast("Switched to English");
    }
  });
})();
