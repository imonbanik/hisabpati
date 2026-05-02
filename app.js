const STORAGE_KEY = "hisabpati-preferences";
const VIEWS = new Set(["login", "signup"]);

const translations = {
  bn: {
    htmlLang: "bn",
    switchCurrent: "বাংলা",
    switchOther: "EN",
    switchLabel: "ইংরেজিতে বদলান",
    brandPill: "স্মার্ট হিসাব, সহজ ব্যবসা",
    languageTitle: "Select Language / ভাষা নির্বাচন",
    languageLead: "শুরুতেই আপনার পছন্দের ভাষা বেছে নিন। পরে যেকোনো সময় উপরের বাটন থেকে বদলাতে পারবেন।",
    banglaCardTitle: "বাংলা",
    banglaCardCaption: "বাংলা ইন্টারফেস",
    englishCardTitle: "English",
    englishCardCaption: "English interface",
    footerName: "Hisabpati",
    footerCopy: "ব্যবসার দৈনিক হিসাব রাখার হালকা ও নির্ভরযোগ্য সঙ্গী",
    phoneLabel: "ফোন নম্বর",
    phonePlaceholder: "ফোন নম্বর লিখুন",
    passwordLabel: "পাসওয়ার্ড",
    passwordPlaceholder: "পাসওয়ার্ড লিখুন",
    loginButton: "প্রবেশ করুন",
    noAccountButton: "অ্যাকাউন্ট নেই? তৈরি করুন",
    createAccountTitle: "অ্যাকাউন্ট তৈরি করুন",
    nameLabel: "আপনার নাম",
    namePlaceholder: "আপনার নাম লিখুন",
    businessLabel: "আপনার ব্যবসার নাম",
    businessPlaceholder: "ব্যবসার নাম লিখুন (ঐচ্ছিক)",
    signupPhoneLabel: "ফোন নম্বর",
    signupPhonePlaceholder: "ফোন নম্বর লিখুন",
    signupPasswordLabel: "পাসওয়ার্ড",
    signupPasswordPlaceholder: "পাসওয়ার্ড লিখুন",
    confirmPasswordLabel: "পাসওয়ার্ড আবার লিখুন",
    confirmPasswordPlaceholder: "পাসওয়ার্ড আবার লিখুন",
    referCodeLabel: "রেফার কোড (ঐচ্ছিক)",
    referCodePlaceholder: "রেফার কোড লিখুন",
    signupButton: "সাইন আপ",
    haveAccountButton: "অ্যাকাউন্ট আছে? লগইন",
    loginToast: "ইউআই প্রস্তুত। পরের ধাপে আসল লগইন সিস্টেম সংযুক্ত করা হবে।",
    signupToast: "সাইন আপ স্ক্রিন প্রস্তুত। পরের ধাপে ব্যাকএন্ড ও ভেরিফিকেশন যুক্ত করা হবে।",
  },
  en: {
    htmlLang: "en",
    switchCurrent: "English",
    switchOther: "বাং",
    switchLabel: "Switch to Bangla",
    brandPill: "Smart bookkeeping for everyday business",
    languageTitle: "Select Language / ভাষা নির্বাচন",
    languageLead: "Choose the interface language first. You can switch it anytime from the top-right button.",
    banglaCardTitle: "বাংলা",
    banglaCardCaption: "Bangla interface",
    englishCardTitle: "English",
    englishCardCaption: "English interface",
    footerName: "Hisabpati",
    footerCopy: "A lightweight and dependable companion for day-to-day business records",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter phone number",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter password",
    loginButton: "Log In",
    noAccountButton: "Don’t have an account? Create one",
    createAccountTitle: "Create Account",
    nameLabel: "Your Name",
    namePlaceholder: "Write your name",
    businessLabel: "Your Business Name",
    businessPlaceholder: "Write business name (Optional)",
    signupPhoneLabel: "Phone Number",
    signupPhonePlaceholder: "Write phone number",
    signupPasswordLabel: "Password",
    signupPasswordPlaceholder: "Write password",
    confirmPasswordLabel: "Re-enter Password",
    confirmPasswordPlaceholder: "Write password again",
    referCodeLabel: "Refer Code (Optional)",
    referCodePlaceholder: "Write refer code",
    signupButton: "Sign Up",
    haveAccountButton: "Have an account? Login",
    loginToast: "The UI is ready. Real authentication will be connected in the next phase.",
    signupToast: "The sign-up screen is ready. Backend and verification come next.",
  },
};

const state = {
  language: loadLanguage(),
  view: getInitialView(),
  toast: "",
  passwordVisible: {
    login: false,
    signup: false,
    confirm: false,
  },
  forms: {
    loginPhone: "",
    loginPassword: "",
    signupName: "",
    signupBusiness: "",
    signupPhone: "",
    signupPassword: "",
    signupConfirmPassword: "",
    signupRefer: "",
  },
};

let toastTimer = null;
const root = document.getElementById("app");

const icons = {
  translate: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 7h8"/>
      <path d="M9 4v3c0 4-2 7-5 9"/>
      <path d="M12 20l4-9 4 9"/>
      <path d="M13.2 17h5.6"/>
    </svg>
  `,
  user: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 12.75a4.88 4.88 0 1 0 0-9.75 4.88 4.88 0 0 0 0 9.75Zm0 2.25c-4.42 0-8 2.43-8 5.42 0 .32.26.58.58.58h14.84c.32 0 .58-.26.58-.58 0-2.99-3.58-5.42-8-5.42Z"/>
    </svg>
  `,
  shop: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 10.4 4.7 5h14.6L21 10.4"/>
      <path d="M5 10.5V19h14v-8.5"/>
      <path d="M3.7 10.4h16.6"/>
      <path d="M8.5 13.5h7"/>
    </svg>
  `,
  phone: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M7.1 3.9a1.8 1.8 0 0 1 1.8-.44l2.02.58c.67.19 1.16.75 1.24 1.45l.17 1.49c.04.38-.08.76-.33 1.05L10.8 9.6a14.1 14.1 0 0 0 3.6 3.6l1.48-1.2c.29-.25.67-.37 1.05-.33l1.49.17c.7.08 1.26.57 1.45 1.24l.58 2.03a1.8 1.8 0 0 1-.44 1.79l-1.26 1.25a2.84 2.84 0 0 1-2.7.77A16.62 16.62 0 0 1 5.08 7.86a2.84 2.84 0 0 1 .77-2.7L7.1 3.9Z"/>
    </svg>
  `,
  gift: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7"/>
      <path d="M21 8v4H3V8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1Z"/>
      <path d="M12 20V7"/>
      <path d="M12 7H8.7a2.7 2.7 0 1 1 0-5.4C11.26 1.6 12 4.3 12 7Z"/>
      <path d="M12 7h3.3a2.7 2.7 0 1 0 0-5.4C12.74 1.6 12 4.3 12 7Z"/>
    </svg>
  `,
  eye: `
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  `,
};

function loadLanguage() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return stored.language === "en" ? "en" : "bn";
  } catch {
    return "bn";
  }
}

function persistLanguage() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      language: state.language,
    }),
  );
}

function getInitialView() {
  const hash = window.location.hash.replace("#", "");
  return VIEWS.has(hash) ? hash : "login";
}

function syncHash() {
  const nextHash = `#${state.view}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, "", nextHash);
  }
}

function text(key) {
  return translations[state.language][key];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function render() {
  document.documentElement.lang = text("htmlLang");

  root.innerHTML = `
    <main class="app-shell">
      <section class="stage">
        ${renderLanguageSwitch()}
        ${renderScreen()}
        ${state.toast ? `<div class="toast" role="status" aria-live="polite">${escapeHtml(state.toast)}</div>` : ""}
      </section>
    </main>
  `;
}

function renderLanguageSwitch() {
  return `
    <button
      class="language-switch"
      type="button"
      data-action="toggle-language"
      aria-label="${escapeHtml(text("switchLabel"))}"
    >
      <span class="language-switch__icon">${icons.translate}</span>
      <span class="language-switch__current">${escapeHtml(text("switchCurrent"))}</span>
      <span class="language-switch__other">${escapeHtml(text("switchOther"))}</span>
    </button>
  `;
}

function renderScreen() {
  if (state.view === "login") {
    return renderLoginScreen();
  }

  return renderSignupScreen();
}

function renderLoginScreen() {
  return `
    <section class="screen">
      <div class="auth-layout">
        <div class="auth-header">
          <img
            class="brand-logo brand-logo--auth"
            src="./assets/hisabpati-logo.png"
            alt="Hisabpati logo"
          />
        </div>

        <form class="auth-form" data-form="login">
          ${renderField({
            field: "loginPhone",
            label: text("phoneLabel"),
            placeholder: text("phonePlaceholder"),
            type: "tel",
            variant: "accent",
            icon: icons.phone,
            inputMode: "tel",
            autoComplete: "tel",
          })}

          ${renderPasswordField({
            field: "loginPassword",
            label: text("passwordLabel"),
            placeholder: text("passwordPlaceholder"),
            visibleKey: "login",
            autoComplete: "current-password",
          })}

          <button class="primary-button" type="submit">${escapeHtml(text("loginButton"))}</button>

          <div class="divider" aria-hidden="true"></div>

          <button
            class="secondary-button"
            type="button"
            data-action="go-signup"
          >
            ${escapeHtml(text("noAccountButton"))}
          </button>
        </form>
      </div>
    </section>
  `;
}

function renderSignupScreen() {
  return `
    <section class="screen">
      <div class="auth-layout">
        <div class="auth-header">
          <h1 class="auth-title">${escapeHtml(text("createAccountTitle"))}</h1>
        </div>

        <form class="auth-form" data-form="signup">
          ${renderField({
            field: "signupName",
            label: text("nameLabel"),
            placeholder: text("namePlaceholder"),
            type: "text",
            variant: "accent",
            icon: icons.user,
            autoComplete: "name",
          })}

          ${renderField({
            field: "signupBusiness",
            label: text("businessLabel"),
            placeholder: text("businessPlaceholder"),
            type: "text",
            variant: "accent",
            icon: icons.shop,
            autoComplete: "organization",
          })}

          ${renderField({
            field: "signupPhone",
            label: text("signupPhoneLabel"),
            placeholder: text("signupPhonePlaceholder"),
            type: "tel",
            variant: "accent",
            icon: icons.phone,
            inputMode: "tel",
            autoComplete: "tel",
          })}

          ${renderPasswordField({
            field: "signupPassword",
            label: text("signupPasswordLabel"),
            placeholder: text("signupPasswordPlaceholder"),
            visibleKey: "signup",
            autoComplete: "new-password",
          })}

          ${renderPasswordField({
            field: "signupConfirmPassword",
            label: text("confirmPasswordLabel"),
            placeholder: text("confirmPasswordPlaceholder"),
            visibleKey: "confirm",
            autoComplete: "new-password",
          })}

          ${renderField({
            field: "signupRefer",
            label: text("referCodeLabel"),
            placeholder: text("referCodePlaceholder"),
            type: "text",
            variant: "accent",
            icon: icons.gift,
            autoComplete: "off",
          })}

          <button class="primary-button" type="submit">${escapeHtml(text("signupButton"))}</button>

          <div class="divider" aria-hidden="true"></div>

          <button
            class="secondary-button"
            type="button"
            data-action="go-login"
          >
            ${renderFooterAction(text("haveAccountButton"), "Login")}
          </button>
        </form>
      </div>
    </section>
  `;
}

function renderFooterAction(label, emphasisWord) {
  const safeLabel = escapeHtml(label);

  if (state.language === "bn") {
    return safeLabel.replace("লগইন", "<strong>লগইন</strong>");
  }

  return safeLabel.replace(emphasisWord, `<strong>${emphasisWord}</strong>`);
}

function renderField({
  field,
  label,
  placeholder,
  type,
  variant,
  icon,
  inputMode = "",
  autoComplete = "",
}) {
  const variantClass = variant === "accent" ? "input-shell--accent" : "input-shell--dark";

  return `
    <label class="field">
      <span class="field__label">${escapeHtml(label)}</span>
      <span class="input-shell ${variantClass}">
        <input
          class="field__input"
          data-field="${field}"
          type="${type}"
          value="${escapeHtml(state.forms[field] || "")}"
          placeholder="${escapeHtml(placeholder)}"
          ${inputMode ? `inputmode="${inputMode}"` : ""}
          ${autoComplete ? `autocomplete="${autoComplete}"` : ""}
        />
        <span class="field__icon" aria-hidden="true">${icon}</span>
      </span>
    </label>
  `;
}

function renderPasswordField({
  field,
  label,
  placeholder,
  visibleKey,
  autoComplete = "",
}) {
  return `
    <label class="field">
      <span class="field__label">${escapeHtml(label)}</span>
      <span class="input-shell input-shell--dark">
        <input
          class="field__input"
          data-field="${field}"
          type="${state.passwordVisible[visibleKey] ? "text" : "password"}"
          value="${escapeHtml(state.forms[field] || "")}"
          placeholder="${escapeHtml(placeholder)}"
          ${autoComplete ? `autocomplete="${autoComplete}"` : ""}
        />
        <button
          class="field__button"
          type="button"
          data-action="toggle-password"
          data-password="${visibleKey}"
          aria-label="Toggle password visibility"
        >
          ${icons.eye}
        </button>
      </span>
    </label>
  `;
}

function toggleLanguage() {
  state.language = state.language === "bn" ? "en" : "bn";
  persistLanguage();
  render();
}

function setLanguage(language) {
  state.language = language === "en" ? "en" : "bn";
  state.view = "login";
  persistLanguage();
  syncHash();
  render();
}

function goTo(view) {
  if (!VIEWS.has(view)) {
    return;
  }

  state.view = view;
  syncHash();
  render();
}

function showToast(message) {
  state.toast = message;
  render();

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2600);
}

root.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) {
    return;
  }

  const action = actionTarget.dataset.action;

  if (action === "toggle-language") {
    toggleLanguage();
    return;
  }

  if (action === "go-signup") {
    goTo("signup");
    return;
  }

  if (action === "go-login") {
    goTo("login");
    return;
  }

  if (action === "toggle-password") {
    const key = actionTarget.dataset.password;
    state.passwordVisible[key] = !state.passwordVisible[key];
    render();
  }
});

root.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }

  const field = event.target.dataset.field;
  if (!field) {
    return;
  }

  state.forms[field] = event.target.value;
});

root.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!(event.target instanceof HTMLFormElement)) {
    return;
  }

  const form = event.target.dataset.form;

  if (form === "signup") {
    showToast(text("signupToast"));
    return;
  }

  showToast(text("loginToast"));
});

window.addEventListener("hashchange", () => {
  const nextView = getInitialView();
  if (nextView !== state.view) {
    state.view = nextView;
    render();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js?v=20260502b").catch(() => {});
  });
}

syncHash();
render();
