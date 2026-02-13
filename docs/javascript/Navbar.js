const navbar = document.getElementById("navbar");

navbar.innerHTML = `
  <header id="siteHeader" class="fixed inset-x-0 top-0 z-50">
    <div id="navContainer" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div id="navBar" class="relative mt-5 flex items-center justify-between rounded-2xl px-3 py-3 transition-all duration-300">
        <a href="index.html" class="inline-flex items-center gap-3 shrink-0">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
            <i class="fa-solid fa-shield-halved"></i>
          </span>
          <span id="brandText" class="text-lg font-semibold tracking-tight text-slate-900">EmeraldGuard</span>
        </a>

        <nav class="hidden lg:flex items-center gap-1">
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="index.html">Home</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="about.html">About</a>

          <div class="relative">
            <button
              id="pestsBtn"
              type="button"
              aria-haspopup="true"
              aria-expanded="false"
              class="navLink inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition"
            >
              Pests
              <span id="pestsCaret" class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-slate-900/5 text-slate-700 transition">
                <i class="fa-solid fa-chevron-down text-xs"></i>
              </span>
            </button>

            <div
              id="pestsMenu"
              class="absolute left-0 top-full mt-3 w-[360px] origin-top-left rounded-2xl bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 opacity-0 translate-y-1 scale-[0.98] pointer-events-none transition-all duration-200"
              role="menu"
              aria-hidden="true"
            >
              <div class="p-4">
                <div class="flex items-start gap-4 rounded-2xl bg-[#228B22]/8 p-4 ring-1 ring-[#228B22]/15">
                  <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#228B22] ring-1 ring-slate-200">
                    <i class="fa-solid fa-bug"></i>
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-slate-900">Explore pest solutions</p>
                    <p class="mt-1 text-sm text-slate-600">Find the right service for what you’re seeing.</p>
                  </div>
                </div>

                <div class="mt-4 grid grid-cols-2 gap-2">
                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="ants.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-bug"></i>
                    </span>
                    Ants
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="roaches.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-skull-crossbones"></i>
                    </span>
                    Roaches
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="rodents.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-otter"></i>
                    </span>
                    Rodents
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="bed-bugs.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-bug"></i>
                    </span>
                    Bed Bugs
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="fleas.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-shield-dog"></i>
                    </span>
                    Fleas
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="spiders.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-spider"></i>
                    </span>
                    Spiders
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="yellow-jackets.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-triangle-exclamation"></i>
                    </span>
                    Yellow Jackets
                  </a>

                  <a class="pestLink flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
                    href="mosquitoes.html" role="menuitem">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                      <i class="fa-solid fa-mosquito"></i>
                    </span>
                    Mosquitoes
                  </a>
                </div>

                <div class="mt-4 flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div class="flex  items-start gap-3">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#228B22] ring-1 ring-slate-200">
                      <i class="fa-solid fa-circle-check"></i>
                    </span>
                    <div>
                      <p class="text-sm font-semibold text-slate-900">Not sure what it is?</p>
                      <p class="mt-1 text-sm text-slate-600">We’ll help identify it fast.</p>
                    </div>
                  </div>
                  <a href="contact.html" class="inline-flex items-center justify-center rounded-2xl bg-[#228B22] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95">
                    Get Help
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="faq.html">FAQ</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="contact.html">Contact</a>
        </nav>

        <div class="hidden lg:flex items-center gap-3">
          <a href="contact.html" class="inline-flex items-center gap-2 rounded-2xl bg-[#228B22] px-5 py-3.5 text-sm font-semibold text-white transition hover:opacity-95 active:scale-[0.98]">
            <i class="fa-solid fa-bolt"></i>
            Get a Quote
          </a>
        </div>

        <button
          id="menuBtn"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
          class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15 transition hover:bg-[#228B22]/15 active:scale-[0.98] lg:hidden"
        >
          <i class="fa-solid fa-bars text-base"></i>
        </button>
      </div>
    </div>
  </header>

  <div id="menuOverlay" class="fixed inset-0 z-[60] hidden bg-slate-950/35 backdrop-blur-sm opacity-0 transition-opacity duration-300"></div>

  <aside
    id="menuPanel"
    class="fixed right-0 top-0 z-[70] h-full w-[86%] max-w-sm translate-x-full bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 transition-transform duration-300 ease-out overflow-y-auto"
    aria-hidden="true"
  >
    <div class="flex items-center justify-between px-5 py-5">
      <a href="index.html" class="inline-flex items-center gap-3">
        <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
          <i class="fa-solid fa-shield-halved"></i>
        </span>
        <span class="text-base font-semibold tracking-tight text-slate-900">EmeraldGuard</span>
      </a>

      <button
        id="closeBtn"
        type="button"
        aria-label="Close menu"
        class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 ring-1 ring-slate-200 transition hover:bg-[#228B22]/10 hover:text-[#228B22] active:scale-[0.98]"
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
    </div>

    <div class="px-5 pb-7">
      <div class="rounded-2xl bg-[#228B22] p-5 text-white">
        <p class="text-sm font-semibold">Premium pest protection</p>
        <p class="mt-1 text-sm text-white/80">Clear plans. Fast scheduling. Results you can trust.</p>

        <a href="contact.html" class="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#228B22] transition hover:bg-white/90">
          <i class="fa-solid fa-bolt"></i>
          Get a Free Quote
        </a>
      </div>

      <nav class="mt-5">
        <ul class="space-y-2">
          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="index.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-house"></i>
              </span>
              Home
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="about.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-circle-info"></i>
              </span>
              About
            </a>
          </li>

          <li class="pt-2">
            <p class="px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Pest Pages</p>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="ants.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-bug"></i>
              </span>
              Ants
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="bed-bugs.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-bug"></i>
              </span>
              Bed Bugs
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="fleas.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-shield-dog"></i>
              </span>
              Fleas
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="roaches.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-skull-crossbones"></i>
              </span>
              Roaches
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="spiders.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-spider"></i>
              </span>
              Spiders
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="yellow-jackets.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-triangle-exclamation"></i>
              </span>
              Yellow Jackets
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="mosquitoes.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-mosquito"></i>
              </span>
              Mosquitoes
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="rodents.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-otter"></i>
              </span>
              Rodents
            </a>
          </li>

          <li class="pt-2">
            <p class="px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Support</p>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="faq.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-circle-question"></i>
              </span>
              FAQ
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="contact.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15">
                <i class="fa-solid fa-envelope"></i>
              </span>
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <div class="mt-6 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
        <div class="flex items-start gap-4">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#228B22] ring-1 ring-slate-200">
            <i class="fa-solid fa-phone"></i>
          </span>
          <div>
            <p class="text-sm font-semibold text-slate-900">Call for quick scheduling</p>
            <a href="tel:+15552478921" class="mt-1 inline-block text-sm font-semibold text-[#228B22]">(555) 247-8921</a>
          </div>
        </div>
      </div>
    </div>
  </aside>
`;

const navBar = document.getElementById("navBar");
const navContainer = document.getElementById("navContainer");
const brandText = document.getElementById("brandText");
const menuBtn = document.getElementById("menuBtn");

const navLinks = Array.from(document.querySelectorAll(".navLink"));
const mNavLinks = Array.from(document.querySelectorAll(".mNavLink"));
const pestLinks = Array.from(document.querySelectorAll(".pestLink"));

const pestPages = new Set([
  "ants.html",
  "bed-bugs.html",
  "fleas.html",
  "roaches.html",
  "spiders.html",
  "yellow-jackets.html",
  "mosquitoes.html",
  "rodents.html",
]);

const currentPage = (() => {
  const p = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  return p.includes(".html") ? p : "index.html";
})();

const applyActiveLinks = () => {
  navLinks.forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const active = href === currentPage;

    a.classList.toggle("bg-[#228B22]/10", active);
    a.classList.toggle("text-[#228B22]", active);
    a.classList.toggle("ring-1", active);
    a.classList.toggle("ring-[#228B22]/15", active);

    if (!active) {
      a.classList.add("text-slate-700");
      a.classList.remove("text-[#228B22]");
      a.classList.add("hover:text-[#228B22]");
      a.classList.add("hover:bg-[#228B22]/5");
    } else {
      a.classList.remove("text-slate-700");
    }

    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  mNavLinks.forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const active = href === currentPage;

    a.classList.toggle("bg-[#228B22]/5", active);
    a.classList.toggle("ring-[#228B22]/20", active);

    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  pestLinks.forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const active = href === currentPage;

    a.classList.toggle("bg-[#228B22]/5", active);
    a.classList.toggle("ring-[#228B22]/20", active);

    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  const pestsBtn = document.getElementById("pestsBtn");
  const pestsActive = pestPages.has(currentPage);

  if (pestsBtn) {
    pestsBtn.classList.toggle("bg-[#228B22]/10", pestsActive);
    pestsBtn.classList.toggle("text-[#228B22]", pestsActive);
    pestsBtn.classList.toggle("ring-1", pestsActive);
    pestsBtn.classList.toggle("ring-[#228B22]/15", pestsActive);

    if (!pestsActive) {
      pestsBtn.classList.add("text-slate-700");
      pestsBtn.classList.remove("text-[#228B22]");
      pestsBtn.classList.add("hover:text-[#228B22]");
      pestsBtn.classList.add("hover:bg-[#228B22]/5");
    } else {
      pestsBtn.classList.remove("text-slate-700");
    }
  }
};

const setTopStyle = () => {
  if (navContainer) navContainer.className = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300";
  if (navBar) navBar.className = "relative mt-5 flex items-center justify-between rounded-2xl px-3 py-3 transition-all duration-300 bg-white/70 ring-1 ring-slate-200 shadow-sm shadow-slate-900/5 backdrop-blur";
  if (brandText) brandText.className = "text-lg font-semibold tracking-tight text-slate-900";
  if (menuBtn) menuBtn.className = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15 transition hover:bg-[#228B22]/15 active:scale-[0.98] lg:hidden";
  applyActiveLinks();
};

const setScrolledStyle = () => {
  if (navContainer) navContainer.className = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 transition-all duration-300";
  if (navBar) navBar.className = "relative mt-2 flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-300 bg-white/90 ring-1 ring-slate-200 shadow-lg shadow-slate-900/5 backdrop-blur";
  if (brandText) brandText.className = "text-lg font-semibold tracking-tight text-slate-900";
  if (menuBtn) menuBtn.className = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#228B22]/10 text-[#228B22] ring-1 ring-[#228B22]/15 transition hover:bg-[#228B22]/15 active:scale-[0.98] lg:hidden";
  applyActiveLinks();
};

const menuBtnEl = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("menuOverlay");
const panel = document.getElementById("menuPanel");

const lockScroll = () => {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
};

const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
};

const setMenuClosed = (immediate = false) => {
  if (!overlay || !panel) return;

  if (immediate) {
    overlay.style.transition = "none";
    panel.style.transition = "none";
  }

  overlay.classList.add("hidden");
  overlay.classList.add("opacity-0");
  overlay.classList.remove("opacity-100");

  panel.classList.add("translate-x-full");
  panel.classList.remove("translate-x-0");
  panel.style.transform = "translateX(100%)";
  panel.setAttribute("aria-hidden", "true");

  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "false");
  unlockScroll();

  if (immediate) {
    overlay.offsetHeight;
    panel.offsetHeight;
    overlay.style.transition = "";
    panel.style.transition = "";
  }
};

const openMenu = () => {
  if (!overlay || !panel) return;

  overlay.classList.remove("hidden");
  lockScroll();
  panel.setAttribute("aria-hidden", "false");
  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "true");

  requestAnimationFrame(() => {
    overlay.classList.remove("opacity-0");
    overlay.classList.add("opacity-100");
    panel.classList.remove("translate-x-full");
    panel.classList.add("translate-x-0");
    panel.style.transform = "translateX(0)";
  });
};

const closeMenu = () => {
  if (!overlay || !panel) return;

  overlay.classList.add("opacity-0");
  overlay.classList.remove("opacity-100");

  panel.classList.add("translate-x-full");
  panel.classList.remove("translate-x-0");
  panel.style.transform = "translateX(100%)";
  panel.setAttribute("aria-hidden", "true");

  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "false");
  unlockScroll();

  setTimeout(() => overlay.classList.add("hidden"), 300);
};

if (menuBtnEl) menuBtnEl.addEventListener("click", () => {
  closePestsMenu(true);
  openMenu();
});
if (closeBtn) closeBtn.addEventListener("click", closeMenu);
if (overlay) overlay.addEventListener("click", () => {
  closePestsMenu(true);
  closeMenu();
});

const pestsBtn = document.getElementById("pestsBtn");
const pestsMenu = document.getElementById("pestsMenu");
const pestsCaret = document.getElementById("pestsCaret");

const openPestsMenu = () => {
  if (!pestsBtn || !pestsMenu) return;
  pestsBtn.setAttribute("aria-expanded", "true");
  pestsMenu.setAttribute("aria-hidden", "false");
  pestsMenu.classList.remove("opacity-0", "translate-y-1", "scale-[0.98]", "pointer-events-none");
  pestsMenu.classList.add("opacity-100", "translate-y-0", "scale-100", "pointer-events-auto");
  if (pestsCaret) pestsCaret.classList.add("bg-[#228B22]/10", "text-[#228B22]");
};

function closePestsMenu(immediate = false) {
  if (!pestsBtn || !pestsMenu) return;
  pestsBtn.setAttribute("aria-expanded", "false");
  pestsMenu.setAttribute("aria-hidden", "true");

  if (immediate) {
    pestsMenu.classList.add("opacity-0", "translate-y-1", "scale-[0.98]", "pointer-events-none");
    pestsMenu.classList.remove("opacity-100", "translate-y-0", "scale-100", "pointer-events-auto");
  } else {
    pestsMenu.classList.add("opacity-0", "translate-y-1", "scale-[0.98]");
    pestsMenu.classList.remove("opacity-100", "translate-y-0", "scale-100");
    setTimeout(() => pestsMenu.classList.add("pointer-events-none"), 160);
  }

  if (pestsCaret) pestsCaret.classList.remove("bg-[#228B22]/10", "text-[#228B22]");
}

if (pestsBtn) {
  pestsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const expanded = pestsBtn.getAttribute("aria-expanded") === "true";
    if (expanded) closePestsMenu();
    else openPestsMenu();
  });
}

if (pestsMenu) {
  pestsMenu.addEventListener("click", (e) => e.stopPropagation());
}

window.addEventListener("click", () => closePestsMenu());
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePestsMenu(true);
    closeMenu();
  }
});

const applyNavState = () => {
  const atTop = window.scrollY <= 8;
  if (atTop) setTopStyle();
  else setScrolledStyle();
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    applyNavState();
    closePestsMenu(true);
    ticking = false;
  });
};

window.addEventListener("scroll", onScroll, { passive: true });

applyActiveLinks();
applyNavState();
setMenuClosed(true);
closePestsMenu(true);
