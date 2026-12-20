(() => {
  "use strict";

  // -------------------------------------------------------------------
  // Day & Night Mode (persisted in localStorage)
  // -------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  const themeColorMeta = document.getElementById("theme-color-meta");
  const themeLabel = themeToggle?.querySelector(".theme-toggle-label");

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to day mode" : "Switch to night mode"
      );
      themeToggle.setAttribute(
        "title",
        isDark ? "Switch to day mode" : "Switch to night mode"
      );
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? "Day" : "Night";
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#0D0F14" : "#F7F6F2");
    }
  };

  applyTheme(document.documentElement.dataset.theme || "light");

  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("bm-theme", next);
    } catch {
      // Ignore storage restrictions
    }
  });

  // -------------------------------------------------------------------
  // Sticky header shadow on scroll
  // -------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // -------------------------------------------------------------------
  // Mobile navigation drawer
  // -------------------------------------------------------------------
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  };

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.hidden = expanded;
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // -------------------------------------------------------------------
  // Active nav highlighting + smooth reveal on scroll
  // -------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-40% 0px -48% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));

    const reveals = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  // -------------------------------------------------------------------
  // Hero interactive architecture lens
  // -------------------------------------------------------------------
  const lensData = {
    mobile: {
      focus: '"Flutter & Firebase Apps"',
      stack: '["Dart", "Flutter", "Firestore"]',
      project: '"AquaCare · FitPulse"',
      ui: "Flutter · Dart · Material 3",
      data: "Firebase Auth · Cloud Firestore",
      build: "AquaCare Mobile App",
    },
    web: {
      focus: '"Modern Web Interfaces"',
      stack: '["React.js", "Next.js", "REST"]',
      project: '"AquaCare Admin Console"',
      ui: "HTML · CSS · JavaScript · React",
      data: "Node.js · Express · MongoDB / SQL",
      build: "AquaCare React Admin",
    },
    ml: {
      focus: '"Message Classification"',
      stack: '["Python", "TFLite", "Kotlin"]',
      project: '"Smart Spam Detection"',
      ui: "Jetpack Compose Inbox UI",
      data: "On-device TFLite + Room DB",
      build: "SpamScanner Capstone",
    },
  };

  document.querySelectorAll(".lens-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.lens;
      const item = lensData[key];
      if (!item) return;

      document.querySelectorAll(".lens-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      document.getElementById("lens-focus").textContent = item.focus;
      document.getElementById("lens-stack").textContent = item.stack;
      document.getElementById("lens-project").textContent = item.project;
      document.getElementById("layer-ui").textContent = item.ui;
      document.getElementById("layer-data").textContent = item.data;
      document.getElementById("layer-build").textContent = item.build;
    });
  });

  // -------------------------------------------------------------------
  // AquaCare phone & admin preview switchers
  // -------------------------------------------------------------------
  document.querySelectorAll("[data-phone-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.phoneTab;
      document.querySelectorAll("[data-phone-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-phone-view]").forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.phoneView === target);
      });
    });
  });

  document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.adminTab;
      document.querySelectorAll("[data-admin-tab]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      document.querySelectorAll("[data-admin-view]").forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.adminView === target);
      });
    });
  });

  // -------------------------------------------------------------------
  // Smart Spam Detection conceptual sample switcher
  // -------------------------------------------------------------------
  const spamSamples = {
    ham: {
      text: "Your OTP for login is 482910. Do not share this code with anyone.",
      label: "HAM",
      pill: "HAM · Legitimate",
      pillClass: "is-ham",
      note: "Standard informational message without promotional bait or phishing links.",
    },
    spam: {
      text: "LIMITED TIME OFFER!! Flat 70% cashback deal today only. Shop now before sale ends!",
      label: "SPAM",
      pill: "SPAM · Promotional",
      pillClass: "is-spam",
      note: "Illustrative example of marketing/promotional spam keywords.",
    },
    smishing: {
      text: "URGENT: Your bank account is suspended. Claim verification immediately at http://verify-now.example",
      label: "SMISHING",
      pill: "SMISHING · Phishing Risk",
      pillClass: "is-smishing",
      note: "Illustrative example combining account urgency cues with an unverified link.",
    },
  };

  document.querySelectorAll("[data-sample]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const item = spamSamples[chip.dataset.sample];
      if (!item) return;

      document.querySelectorAll("[data-sample]").forEach((c) => {
        c.classList.toggle("is-active", c === chip);
      });

      document.getElementById("spam-sample-input").value = item.text;
      document.getElementById("spam-result-label").textContent = item.label;
      const pill = document.getElementById("spam-result-pill");
      pill.textContent = item.pill;
      pill.className = `result-pill ${item.pillClass}`;
      document.getElementById("spam-result-note").textContent = item.note;
    });
  });

  // -------------------------------------------------------------------
  // Expense Tracker module preview switcher
  // -------------------------------------------------------------------
  const expenseViews = {
    home: {
      title: "Home Dashboard",
      file: "home_screen.dart",
      desc: "Central overview combining income and expense summaries powered by <code>ExpenseProvider</code> and <code>IncomeProvider</code> via <code>MultiProvider</code>.",
      specs: [
        ["Currency", "Indian Rupee (₹)"],
        ["State", "Provider"],
        ["Storage", "SharedPreferences"],
        ["Charts", "FL Chart"],
      ],
    },
    expenses: {
      title: "Expenses & Analytics",
      file: "expenses_screen.dart",
      desc: "Add and review expense records by category and date, attach receipt/bill images via <code>image_picker</code>, and inspect spending in <code>analytics_screen.dart</code>.",
      specs: [
        ["Model", "amount, category, date"],
        ["Receipts", "Base64 receiptData"],
        ["Analytics", "Dedicated screen"],
        ["Add Flow", "add_expense_screen.dart"],
      ],
    },
    income: {
      title: "Income Tracking",
      file: "income_screen.dart",
      desc: "Dedicated income log paired with <code>add_income_screen.dart</code> and <code>IncomeProvider</code> for keeping cash inflows organized alongside spending.",
      specs: [
        ["Provider", "IncomeProvider"],
        ["Add Flow", "add_income_screen.dart"],
        ["Theme", "Material 3 Light"],
        ["Persistence", "Local device storage"],
      ],
    },
    budget: {
      title: "Monthly Budget",
      file: "budget_screen.dart",
      desc: "Monthly budgeting view helping users plan spending limits and track financial activity in one place.",
      specs: [
        ["Scope", "Monthly budgets"],
        ["Notifications", "flutter_local_notifications"],
        ["UI Accent", "#20A4F3"],
        ["Animations", "Lottie"],
      ],
    },
    profile: {
      title: "Profile & Preferences",
      file: "profile_screen.dart",
      desc: "User profile module with clean Material 3 inputs, typography via Google Fonts / AnekLatin, and reminder notification setup.",
      specs: [
        ["Typography", "AnekLatin / Google Fonts"],
        ["Service", "NotificationService"],
        ["Navigation", "5-tab NavigationBar"],
        ["Platform", "Flutter (Dart)"],
      ],
    },
  };

  document.querySelectorAll("[data-exp-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = expenseViews[btn.dataset.expTab];
      if (!view) return;

      document.querySelectorAll("[data-exp-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      document.getElementById("exp-view-title").textContent = view.title;
      document.querySelector(".exp-screen-pill").textContent = view.file;
      document.getElementById("exp-view-desc").innerHTML = view.desc;

      const grid = document.getElementById("exp-spec-grid");
      grid.innerHTML = view.specs
        .map(
          ([k, v]) =>
            `<div class="exp-spec-box"><span>${k}</span><strong>${v}</strong></div>`
        )
        .join("");
    });
  });

  // -------------------------------------------------------------------
  // FitPulse screen explorer switcher
  // -------------------------------------------------------------------
  const fitpulseViews = {
    home: {
      file: "lib/screens/home/home_screen.dart",
      heading: "Home Dashboard",
      body: "Daily overview screen inside the four-tab <code>IndexedStack</code> navigation shell (Home, Workout, Progress, Profile) with links into goals and activity details.",
    },
    workout: {
      file: "lib/screens/workout/workout_screen.dart",
      heading: "Workout & Sessions",
      body: "Includes workout listing, <code>exercise_detail_screen.dart</code>, live <code>workout_session_screen.dart</code>, and <code>workout_history_screen.dart</code> backed by local storage.",
    },
    goals: {
      file: "lib/screens/goals/goals_screen.dart",
      heading: "Fitness Goals",
      body: "Manages four persisted targets in <code>StorageService</code>: daily steps (default 10,000), calories burned (1,000), water intake (3 L), and weekly workouts (5).",
    },
    progress: {
      file: "lib/screens/progress/progress_screen.dart",
      heading: "Progress Visualization",
      body: "Visualizes activity data and workout improvements using <code>fl_chart</code> within FitPulse's dark Material 3 interface.",
    },
    profile: {
      file: "lib/screens/profile/profile_screen.dart · bmi_screen.dart",
      heading: "Profile & BMI Calculator",
      body: "Stores user name, fitness level (e.g. Beginner), primary goal, and notification toggle locally — alongside a dedicated <code>bmi_screen.dart</code> utility.",
    },
  };

  document.querySelectorAll("[data-fp-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = fitpulseViews[btn.dataset.fpTab];
      if (!view) return;

      document.querySelectorAll("[data-fp-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      document.getElementById("fp-file").textContent = view.file;
      document.getElementById("fp-heading").textContent = view.heading;
      document.getElementById("fp-body").innerHTML = view.body;
    });
  });

  // -------------------------------------------------------------------
  // Case Study / Project Notes Modal
  // -------------------------------------------------------------------
  const modal = document.getElementById("case-study-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalGithub = document.getElementById("modal-github-link");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");
  let lastFocused = null;

  const caseStudies = {
    aquacare: {
      eyebrow: "PROJECT 01 · ARCHITECTURE NOTES",
      title: "AquaCare Ecosystem",
      github: "https://github.com/bavani-dev/aquacare",
      html: `
        <h4>Repository Structure</h4>
        <ul>
          <li><code>mobile_app/</code> — Flutter app supporting Customer &amp; B2B Dealer roles, product catalog (52+ items), tap-to-zoom lightbox, Light/Dark mode, OpenStreetMap picker (<code>flutter_map</code>), Razorpay Test Mode checkout, orders, service booking, and FCM + local notifications.</li>
          <li><code>admin_panel/</code> — React 19 + Vite console with Overview, Orders, Products CRUD + 1-click catalog seeder, Dealer Approval syncing across <code>users/{uid}</code> and <code>dealers/{uid}</code>, and Service Desk technician assignment.</li>
          <li><code>firebase/</code> — Firestore Security Rules (<code>firestore.rules</code>) and composite indexes (<code>firestore.indexes.json</code>).</li>
          <li><code>automation/</code> — Optional Docker Compose stack (n8n + WAHA) with sample workflow JSON and catalog CSV template.</li>
        </ul>
        <h4>Note on Previews</h4>
        <p>The portfolio preview uses real AquaCare product images from <code>mobile_app/assets/products/</code> and real product titles from <code>catalogSeed.js</code>. It is an architecture preview rather than a screenshot of a live production backend.</p>
      `,
    },
    spam: {
      eyebrow: "PROJECT 02 · BCA CAPSTONE NOTES",
      title: "Smart Spam Detection System",
      github: "https://github.com/bavani-dev/Smart-Spam-Detection-System",
      html: `
        <h4>Context &amp; Implementation</h4>
        <ul>
          <li>Final-year BCA project (2025–2026) submitted to Bharathidasan University: <em>Smart Spam Detection: A Mobile-Based Message Classification System</em>.</li>
          <li>Local Android project (<code>SpamScanner</code>) built with Kotlin, Jetpack Compose, Material 3, Room Database (with migrations v1→v3), WorkManager, and BroadcastReceiver.</li>
          <li>Uses TensorFlow Lite (<code>sms_spam_model.tflite</code> + <code>vocab.txt</code>) inside <code>SmsClassifier.kt</code> to tokenize SMS text locally and predict <code>HAM</code>, <code>SPAM</code>, or <code>SMISHING</code> without uploading messages to external servers.</li>
        </ul>
        <h4>GitHub Sync Note</h4>
        <p>The GitHub repository description highlights ML-based spam classification; as of inspection, source code is maintained locally in the project workspace and can be pushed with the updated README included in this portfolio package.</p>
      `,
    },
    expense: {
      eyebrow: "PROJECT 03 · CODEBASE NOTES",
      title: "Expense Tracker",
      github: "https://github.com/bavani-dev/expensetrackerapp",
      html: `
        <h4>Verified Modules</h4>
        <ul>
          <li><code>lib/screens/home/home_screen.dart</code> — Dashboard summary</li>
          <li><code>lib/screens/expenses/expenses_screen.dart</code>, <code>add_expense/add_expense_screen.dart</code>, <code>analytics/analytics_screen.dart</code></li>
          <li><code>lib/screens/income/income_screen.dart</code> &amp; <code>add_income_screen.dart</code></li>
          <li><code>lib/screens/budget/budget_screen.dart</code> — Monthly budget management</li>
          <li><code>lib/screens/profile/profile_screen.dart</code> &amp; <code>lib/services/notification_service.dart</code></li>
        </ul>
        <h4>Key Packages</h4>
        <p>Flutter, Dart, <code>provider</code>, <code>shared_preferences</code>, <code>fl_chart</code>, <code>flutter_local_notifications</code>, <code>image_picker</code>, <code>google_fonts</code>, <code>lottie</code>, <code>http</code>, and <code>cached_network_image</code>.</p>
      `,
    },
    fitpulse: {
      eyebrow: "PROJECT 04 · CODEBASE NOTES",
      title: "FitPulse",
      github: "https://github.com/bavani-dev/fitpulse",
      html: `
        <h4>Verified Screens</h4>
        <ul>
          <li>Bottom navigation (<code>MainNavigation</code> in <code>lib/main.dart</code>): Home, Workout, Progress, Profile.</li>
          <li>Workout sub-screens: <code>exercise_detail_screen.dart</code>, <code>workout_session_screen.dart</code>, and <code>workout_history_screen.dart</code>.</li>
          <li>Additional screens: <code>goals/goals_screen.dart</code> (daily steps, calories, water, weekly workouts) and <code>profile/bmi_screen.dart</code>.</li>
        </ul>
        <h4>Persistence &amp; Design</h4>
        <p>All profile fields, goal targets, and workout history entries are saved locally via <code>StorageService</code> using <code>shared_preferences</code>. Visual theme uses Material 3 dark mode with <code>#0B0F14</code> scaffold and <code>#7CFF6B</code> accent.</p>
      `,
    },
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocused?.focus();
  };

  document.querySelectorAll("[data-case-study]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = caseStudies[btn.dataset.caseStudy];
      if (!data) return;
      lastFocused = btn;
      modalEyebrow.textContent = data.eyebrow;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.html;
      modalGithub.href = data.github;
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modalClose.focus();
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      closeMobileMenu();
    }
  });

  // -------------------------------------------------------------------
  // Copy Email Micro-interaction
  // -------------------------------------------------------------------
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  };

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "bavanim0905@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email address copied: " + email);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast("Email address copied: " + email);
    }
  });
})();
