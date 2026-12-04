import { projectsPage } from "./projects.js";
import { blogPage } from "./blog.js";
import {
  aboutTimeline,
  contactConfig,
  contactPlatforms,
  navigationMenuItems,
  profileDetails,
  socialPlatforms,
} from "./portfolio-data.js";

const THEME = {
  DARK: "dark",
  LIGHT: "light",
  STORAGE_KEY: "preferred-theme",
};

const rootElement = document.getElementById("root");

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function createIcon(iconClassName, isDecorative = true) {
  const icon = document.createElement("i");
  icon.className = iconClassName;

  if (isDecorative) {
    icon.setAttribute("aria-hidden", "true");
  }

  return icon;
}

function createMenuButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "menu-trigger";
  button.setAttribute("aria-label", "Open navigation menu");
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-expanded", "false");

  const lines = document.createElement("span");
  lines.className = "menu-trigger__lines";

  for (let lineIndex = 0; lineIndex < 3; lineIndex += 1) {
    lines.appendChild(document.createElement("span"));
  }

  button.appendChild(lines);

  return button;
}

function getStoredTheme() {
  const storedTheme = window.localStorage.getItem(THEME.STORAGE_KEY);

  if (storedTheme === THEME.LIGHT || storedTheme === THEME.DARK) {
    return storedTheme;
  }

  const prefersLightTheme =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;

  return prefersLightTheme ? THEME.LIGHT : THEME.DARK;
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  window.localStorage.setItem(THEME.STORAGE_KEY, theme);
}

function createThemeToggle() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  button.setAttribute("aria-label", "Switch to light theme");
  button.setAttribute("aria-pressed", "false");

  const thumb = document.createElement("span");
  thumb.className = "theme-toggle__thumb";
  thumb.appendChild(createIcon("fas fa-moon"));

  button.appendChild(thumb);

  return button;
}

function updateThemeToggle(toggleButton, theme) {
  const nextTheme = theme === THEME.DARK ? THEME.LIGHT : THEME.DARK;
  const iconClassName = theme === THEME.DARK ? "fas fa-moon" : "fas fa-sun";
  const icon = toggleButton.querySelector(".theme-toggle__thumb i");

  toggleButton.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  toggleButton.setAttribute("aria-pressed", String(theme === THEME.LIGHT));

  if (icon) {
    icon.style.opacity = "0";
    icon.style.transform = "scale(0.72) rotate(-18deg)";

    window.setTimeout(() => {
      icon.className = iconClassName;
      icon.setAttribute("aria-hidden", "true");
      icon.style.opacity = "1";
      icon.style.transform = "scale(1) rotate(0deg)";
    }, 110);
  }
}

function createNavigationItem(item, options = {}) {
  const { navigateToScreen, onNavigate } = options;
  const isScreenLink = Boolean(item.screenId);
  const isAction = item.type === "action" || isScreenLink;
  const element = document.createElement(isAction ? "button" : "a");
  element.className = "sheet-menu__item";

  if (isAction) {
    element.type = "button";
    element.addEventListener("click", () => {
      if (item.screenId) {
        navigateToScreen?.(item.screenId);
        return;
      }

      item.onSelect?.();
      onNavigate?.(item);
    });
  } else {
    element.href = item.url;

    if (item.target) {
      element.target = item.target;
    }

    if (item.rel) {
      element.rel = item.rel;
    }

    element.addEventListener("click", () => {
      onNavigate?.(item);
    });
  }

  const leading = document.createElement("span");
  leading.className = "sheet-menu__icon sheet-menu__icon--leading";

  if (item.leftIcon) {
    leading.appendChild(createIcon(item.leftIcon));
  }

  const title = document.createElement("span");
  title.className = "sheet-menu__title";
  title.textContent = item.title;

  const trailing = document.createElement("span");
  trailing.className = "sheet-menu__icon sheet-menu__icon--trailing";

  if (item.rightIcon) {
    trailing.appendChild(createIcon(item.rightIcon));
  }

  element.append(leading, title, trailing);

  return element;
}

function createContactSocialLink(platform) {
  const link = document.createElement("a");
  link.className = "contact-sheet__social-link";
  link.href = platform.url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.setAttribute("aria-label", `Contact on ${capitalize(platform.name)}`);

  const icon = document.createElement("span");
  icon.className = "contact-sheet__social-icon";
  icon.appendChild(createIcon(platform.icon));

  const label = document.createElement("span");
  label.className = "contact-sheet__social-label";
  label.textContent = capitalize(platform.name);

  link.append(icon, label);

  return link;
}

function createProjectScreenCard(project) {
  const article = document.createElement("article");
  article.className = "sheet-project-card";

  const titleRow = document.createElement("div");
  titleRow.className = "sheet-project-card__header";

  const title = document.createElement("h3");
  title.className = "sheet-project-card__title";
  title.textContent = project.name;

  const period = document.createElement("p");
  period.className = "sheet-project-card__period";
  period.append(
    createIcon("far fa-calendar-alt"),
    document.createTextNode(
      ` ${project.startDate}${project.endDate ? ` - ${project.endDate}` : ""}`,
    ),
  );

  titleRow.append(title, period);

  const description = document.createElement("p");
  description.className = "sheet-project-card__description";
  description.textContent = project.description;

  const actions = document.createElement("div");
  actions.className = "sheet-project-card__actions";

  const liveLink = document.createElement("a");
  liveLink.className = "sheet-project-card__action";
  liveLink.href = project.liveUrl;
  liveLink.target = "_blank";
  liveLink.rel = "noopener noreferrer";
  liveLink.append(
    createIcon("fas fa-external-link-alt"),
    document.createTextNode("Live"),
  );

  actions.appendChild(liveLink);

  if (project.sourceUrl) {
    const sourceLink = document.createElement("a");
    sourceLink.className =
      "sheet-project-card__action sheet-project-card__action--secondary";
    sourceLink.href = project.sourceUrl;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.append(
      createIcon("fas fa-code-branch"),
      document.createTextNode("Source"),
    );
    actions.appendChild(sourceLink);
  }

  article.append(titleRow, description, actions);

  return article;
}

function createMainMenuScreen(items, helpers) {
  const nav = document.createElement("nav");
  nav.className = "sheet-menu";
  nav.setAttribute("aria-label", "Main navigation");

  items.forEach((item) => {
    nav.appendChild(
      createNavigationItem(item, {
        navigateToScreen: helpers.navigateToScreen,
        onNavigate: helpers.closeSheet,
      }),
    );
  });

  return nav;
}

function createContactScreen({ closeSheet }) {
  const container = document.createElement("div");
  container.className = "sheet-screen contact-sheet";

  const description = document.createElement("p");
  description.className = "sheet-screen__description";
  description.textContent =
    "Drop a note here or reach out on the platforms below. The message button opens your default mail app.";

  const form = document.createElement("form");
  form.className = "contact-sheet__form";

  const label = document.createElement("label");
  label.className = "contact-sheet__label";
  label.htmlFor = "contact-sheet-message";
  label.textContent = "Message";

  const textarea = document.createElement("textarea");
  textarea.id = "contact-sheet-message";
  textarea.className = "contact-sheet__textarea";
  textarea.name = "message";
  textarea.rows = 4;
  textarea.placeholder = "Hi Saurav, I wanted to reach out about...";

  const actions = document.createElement("div");
  actions.className = "contact-sheet__actions";

  const sendButton = document.createElement("button");
  sendButton.type = "submit";
  sendButton.className = "contact-sheet__send";
  sendButton.append(
    createIcon("far fa-paper-plane"),
    document.createTextNode("Send"),
  );

  actions.appendChild(sendButton);
  form.append(label, textarea, actions);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const trimmedMessage = textarea.value.trim();

    if (!trimmedMessage) {
      textarea.focus();
      return;
    }

    const mailToUrl = `mailto:${contactConfig.email || ""}?subject=${encodeURIComponent(
      contactConfig.mailSubject,
    )}&body=${encodeURIComponent(trimmedMessage)}`;

    window.location.href = mailToUrl;
    closeSheet();
  });

  const socialSection = document.createElement("div");
  socialSection.className = "contact-sheet__socials";

  const socialHeading = document.createElement("h3");
  socialHeading.className = "contact-sheet__socials-title";
  socialHeading.textContent = "Reach me on";

  const socialGrid = document.createElement("div");
  socialGrid.className = "contact-sheet__social-grid";

  contactPlatforms.forEach((platform) => {
    socialGrid.appendChild(createContactSocialLink(platform));
  });

  socialSection.append(socialHeading, socialGrid);
  container.append(description, form, socialSection);

  return { element: container, initialFocusTarget: textarea };
}

function createProjectsScreen({ closeSheet }) {
  const container = document.createElement("div");
  container.className = "sheet-screen projects-sheet";

  const description = document.createElement("p");
  description.className = "sheet-screen__description";
  description.tabIndex = -1;
  description.textContent =
    "A quick view of the current projects. Open any project directly, or jump to the full projects page.";

  const list = document.createElement("div");
  list.className = "projects-sheet__list";

  projectsPage.projects.forEach((project) => {
    const card = createProjectScreenCard(project);
    list.appendChild(card);
  });

  const footer = document.createElement("div");
  footer.className = "projects-sheet__footer";

  const allProjectsLink = document.createElement("a");
  allProjectsLink.className = "projects-sheet__all-link";
  allProjectsLink.href = "/projects";
  allProjectsLink.target = "_self";
  allProjectsLink.append(
    createIcon("fas fa-arrow-right"),
    document.createTextNode("Open full projects page"),
  );
  allProjectsLink.addEventListener("click", () => {
    closeSheet();
  });

  footer.appendChild(allProjectsLink);
  container.append(description, list, footer);

  return { element: container, initialFocusTarget: description };
}

function createBlogScreen({ closeSheet }) {
  const container = document.createElement("div");
  container.className = "sheet-screen projects-sheet"; // Reuse projects-sheet styling

  const description = document.createElement("p");
  description.className = "sheet-screen__description";
  description.tabIndex = -1;
  description.textContent =
    "Read my latest thoughts and announcements. Jump to the full blog for more.";

  const list = document.createElement("div");
  list.className = "projects-sheet__list";

  blogPage.posts.slice(0, 3).forEach((post) => {
    const article = document.createElement("article");
    article.className = "sheet-project-card";

    const titleRow = document.createElement("div");
    titleRow.className = "sheet-project-card__header";

    const title = document.createElement("h3");
    title.className = "sheet-project-card__title";
    title.textContent = post.title;

    const date = document.createElement("p");
    date.className = "sheet-project-card__period";
    date.append(
      createIcon("far fa-calendar-alt"),
      document.createTextNode(` ${post.date}`),
    );

    titleRow.append(title, date);

    const desc = document.createElement("p");
    desc.className = "sheet-project-card__description";
    desc.textContent = post.description;

    const actions = document.createElement("div");
    actions.className = "sheet-project-card__actions";

    const readLink = document.createElement("a");
    readLink.className = "sheet-project-card__action";
    readLink.href = post.isExternal ? post.url : `/blog/post.html?post=${post.slug}`;
    readLink.append(
      createIcon("fas fa-book-open"),
      document.createTextNode("Read"),
    );

    actions.appendChild(readLink);
    article.append(titleRow, desc, actions);
    list.appendChild(article);
  });

  const footer = document.createElement("div");
  footer.className = "projects-sheet__footer";

  const allBlogLink = document.createElement("a");
  allBlogLink.className = "projects-sheet__all-link";
  allBlogLink.href = "/blog";
  allBlogLink.target = "_self";
  allBlogLink.append(
    createIcon("fas fa-arrow-right"),
    document.createTextNode("Open full blog page"),
  );
  allBlogLink.addEventListener("click", () => {
    closeSheet();
  });

  footer.appendChild(allBlogLink);
  container.append(description, list, footer);

  return { element: container, initialFocusTarget: description };
}

function createAboutTimelineItem(item) {
  const entry = document.createElement("article");
  entry.className = "about-sheet__item";

  const dot = document.createElement("span");
  dot.className = "about-sheet__dot";
  dot.setAttribute("aria-hidden", "true");

  const card = document.createElement("div");
  card.className = "about-sheet__card";

  const role = document.createElement("h3");
  role.className = "about-sheet__role";
  role.textContent = item.role;

  const company = document.createElement("p");
  company.className = "about-sheet__company";
  company.textContent = item.company;

  const period = document.createElement("p");
  period.className = "about-sheet__period";
  period.append(createIcon("far fa-calendar-alt"), document.createTextNode(` ${item.period}`));

  card.append(role, company, period);
  entry.append(dot, card);

  return entry;
}

function createAboutScreen() {
  const container = document.createElement("div");
  container.className = "sheet-screen about-sheet";

  const description = document.createElement("p");
  description.className = "sheet-screen__description";
  description.textContent =
    "A concise timeline of my recent roles and progression.";

  const timeline = document.createElement("div");
  timeline.className = "about-sheet__timeline";

  aboutTimeline.forEach((item) => {
    timeline.appendChild(createAboutTimelineItem(item));
  });

  const footer = document.createElement("div");
  footer.className = "about-sheet__footer";

  const aboutLink = document.createElement("a");
  aboutLink.className = "about-sheet__page-link";
  aboutLink.href = "/about";
  aboutLink.target = "_self";
  aboutLink.append(
    createIcon("fas fa-arrow-right"),
    document.createTextNode("Open full about page"),
  );

  footer.appendChild(aboutLink);
  container.append(description, timeline, footer);

  return {
    element: container,
    initialFocusTarget: timeline.querySelector(".about-sheet__card") ?? aboutLink,
  };
}

function createBottomSheetMenu({ items, screens, initialScreenId }) {
  const overlay = document.createElement("div");
  overlay.className = "sheet-overlay";
  overlay.hidden = true;

  const sheet = document.createElement("section");
  sheet.className = "sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-labelledby", "sheet-title");

  const dragHandle = document.createElement("button");
  dragHandle.type = "button";
  dragHandle.className = "sheet__drag-handle";
  dragHandle.setAttribute("aria-label", "Drag or close navigation menu");

  const dragIndicator = document.createElement("span");
  dragIndicator.className = "sheet__drag-indicator";
  dragHandle.appendChild(dragIndicator);

  const header = document.createElement("div");
  header.className = "sheet__header";

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "sheet__back-button";
  backButton.setAttribute("aria-label", "Go back");
  backButton.appendChild(createIcon("fas fa-chevron-left"));

  const title = document.createElement("h2");
  title.id = "sheet-title";
  title.className = "sheet__title";
  title.textContent = "";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "sheet__close-button";
  closeButton.setAttribute("aria-label", "Close navigation menu");
  closeButton.appendChild(createIcon("fas fa-times"));

  header.append(backButton, title, closeButton);

  const content = document.createElement("div");
  content.className = "sheet__content";

  sheet.append(dragHandle, header, content);
  overlay.appendChild(sheet);

  const state = {
    screenStack: [initialScreenId],
  };
  const controls = {
    closeSheet: () => {},
    pushHistory: () => {},
  };

  const updateScreen = () => {
    const currentScreen =
      screens[state.screenStack[state.screenStack.length - 1]];

    if (!currentScreen) {
      return;
    }

    title.textContent = currentScreen.title;
    backButton.hidden = state.screenStack.length === 1;

    const { element, initialFocusTarget } = currentScreen.render({
      closeSheet: () => controls.closeSheet(),
      navigateToScreen,
      goBack,
      items,
    });

    content.replaceChildren(element);
    content.scrollTop = 0;
    state.initialFocusTarget = initialFocusTarget ?? closeButton;
  };

  const navigateToScreen = (screenId) => {
    if (!screens[screenId]) {
      return;
    }

    controls.pushHistory?.();
    state.screenStack.push(screenId);
    updateScreen();
    window.requestAnimationFrame(() => {
      state.initialFocusTarget?.focus?.();
    });
  };

  const goBack = () => {
    if (state.screenStack.length === 1) {
      return;
    }

    state.screenStack.pop();
    updateScreen();
    window.requestAnimationFrame(() => {
      state.initialFocusTarget?.focus?.();
    });
  };

  const resetScreens = () => {
    state.screenStack = [initialScreenId];
    updateScreen();
  };

  updateScreen();

  return {
    overlay,
    sheet,
    dragHandle,
    closeButton,
    backButton,
    resetScreens,
    bindControls(nextControls) {
      controls.closeSheet = nextControls.closeSheet;
      controls.pushHistory = nextControls.pushHistory;
    },
    navigateToScreen,
    goBack,
  };
}

function createCard(platform) {
  const id = platform.url.split("/").pop() ?? platform.name;

  return `<div class="textEffect">
        <p class="textEffect__badge">
          <span class="textEffect__badge-icon"><i class="${platform.icon}"></i></span>
          <span class="textEffect__badge-label">${capitalize(platform.name)}</span>
        </p>
        <p><a href="${platform.url}" id="${platform.name}Link" target="_blank" rel="noopener noreferrer" title="${platform.name}/${id}"><span class="social-handle">${
    platform.name
  }/${id}</span><i class="fas fa-external-link-alt" aria-hidden="true"></i></a></p>
        </div>`;
}

function createProfile() {
  return `<section class="profile-hero">
    <div class="profile-banner">
      <img class="profile-banner__image" src="/assets/images/home-header.png" alt="An illustrated blue sky with Hindi lettering" />
      <div class="profile-banner__glow profile-banner__glow--left"></div>
      <div class="profile-banner__glow profile-banner__glow--right"></div>
      <div class="profile-banner__mesh"></div>
    </div>
    <div class="profile-content">
      <a class="profile-avatar-link" href="./socials" aria-label="Open social cards">
        <img src="/assets/images/defaultPhoto.jpg" alt="Profile picture of ${profileDetails.name}" width="175px" height="175px" style="object-fit: cover">
      </a>
      <div class="nameBackground">
        <p class="inout">${profileDetails.name}<br/>${profileDetails.about}</p>
      </div>
    </div>
  </section>`;
}

function mountMenu(
  triggerButton,
  overlay,
  sheet,
  dragHandle,
  closeButton,
  backButton,
  resetScreens,
  goBack,
) {
  const state = {
    isOpen: false,
    startY: 0,
    currentOffset: 0,
    pointerId: null,
    suppressHandleClick: false,
    lastFocusedElement: null,
    historyDepth: 0,
    suppressNextPopState: false,
  };

  const closeThreshold = 120;

  const setDragOffset = (offset) => {
    state.currentOffset = Math.max(0, offset);
    sheet.style.setProperty("--sheet-drag-offset", `${state.currentOffset}px`);

    if (state.isOpen) {
      overlay.style.opacity = `${Math.max(0, 1 - state.currentOffset / 240)}`;
    }
  };

  const resetDragOffset = () => {
    state.pointerId = null;
    state.currentOffset = 0;
    sheet.style.setProperty("--sheet-drag-offset", "0px");

    if (state.isOpen) {
      overlay.style.opacity = "1";
    } else {
      overlay.style.opacity = "0";
    }
  };

  const closeSheetUi = () => {
    state.isOpen = false;
    overlay.classList.remove("sheet-overlay--open");
    triggerButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("sheet-open");
    resetDragOffset();

    window.setTimeout(() => {
      if (!state.isOpen) {
        overlay.hidden = true;
        resetScreens?.();
        state.lastFocusedElement?.focus?.();
      }
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 430);
  };

  const pushSheetHistory = () => {
    window.history.pushState({ sheetOpen: true }, "", window.location.href);
    state.historyDepth += 1;
  };

  const openSheet = () => {
    if (state.isOpen) {
      return;
    }

    resetScreens?.();
    state.isOpen = true;
    state.lastFocusedElement = document.activeElement;
    if (state.historyDepth === 0) {
      pushSheetHistory();
    }
    overlay.hidden = false;
    triggerButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("sheet-open");
    overlay.style.opacity = "0";
    requestAnimationFrame(() => {
      overlay.classList.add("sheet-overlay--open");
      overlay.style.opacity = "1";
      closeButton.focus();
    });
  };

  const closeSheet = () => {
    if (!state.isOpen) {
      return;
    }

    const historyDepth = state.historyDepth;
    state.historyDepth = 0;
    closeSheetUi();

    if (historyDepth > 0) {
      state.suppressNextPopState = true;
      window.history.go(historyDepth * -1);
    }
  };

  const handlePointerDown = (event) => {
    state.suppressHandleClick = false;
    state.pointerId = event.pointerId;
    state.startY = event.clientY - state.currentOffset;
    dragHandle.setPointerCapture(event.pointerId);
    sheet.classList.add("sheet--dragging");
  };

  const handlePointerMove = (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    setDragOffset(event.clientY - state.startY);

    if (state.currentOffset > 6) {
      state.suppressHandleClick = true;
    }
  };

  const handlePointerUp = (event) => {
    if (state.pointerId !== event.pointerId) {
      return;
    }

    dragHandle.releasePointerCapture(event.pointerId);
    sheet.classList.remove("sheet--dragging");

    if (state.currentOffset > closeThreshold) {
      closeSheet();
      return;
    }

    resetDragOffset();
  };

  triggerButton.addEventListener("click", openSheet);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeSheet();
    }
  });

  dragHandle.addEventListener("click", () => {
    if (!state.suppressHandleClick) {
      closeSheet();
    }
  });
  backButton?.addEventListener("click", () => {
    if (state.historyDepth > 1) {
      state.suppressNextPopState = true;
      state.historyDepth -= 1;
      goBack?.();
      window.history.back();
      return;
    }

    goBack?.();
  });
  closeButton.addEventListener("click", closeSheet);
  dragHandle.addEventListener("pointerdown", handlePointerDown);
  dragHandle.addEventListener("pointermove", handlePointerMove);
  dragHandle.addEventListener("pointerup", handlePointerUp);
  dragHandle.addEventListener("pointercancel", handlePointerUp);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSheet();
    } else if (state.isOpen && event.key === "Tab") {
      const focusable = [...sheet.querySelectorAll('a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("popstate", () => {
    if (state.suppressNextPopState) {
      state.suppressNextPopState = false;
      return;
    }

    if (!state.isOpen) {
      return;
    }

    if (state.historyDepth > 1) {
      state.historyDepth -= 1;
      goBack?.();
      return;
    }

    state.historyDepth = 0;
    closeSheetUi();
  });

  return { openSheet, closeSheet, pushHistory: pushSheetHistory };
}

function mountThemeToggle(toggleButton) {
  let currentTheme = getStoredTheme();

  const syncTheme = () => {
    applyTheme(currentTheme);
    updateThemeToggle(toggleButton, currentTheme);
  };

  toggleButton.addEventListener("click", () => {
    currentTheme = currentTheme === THEME.DARK ? THEME.LIGHT : THEME.DARK;
    syncTheme();
  });

  syncTheme();
}

function mountHomeLight(container) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  let frame = 0;
  let target = null;
  let x = 0;
  let y = 0;

  container.addEventListener("pointermove", (event) => {
    if (motion.matches || !pointer.matches) return;
    const card = event.target.closest(".textEffect");
    if (!card || !container.contains(card)) return;
    target = card;
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const bounds = target.getBoundingClientRect();
      target.style.setProperty("--light-x", `${x - bounds.left}px`);
      target.style.setProperty("--light-y", `${y - bounds.top}px`);
      frame = 0;
    });
  }, { passive: true });
}

function mountFooterParallax(footer) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const artwork = footer.querySelector("img");
  let scheduled = false;
  const update = () => {
    scheduled = false;
    const bounds = footer.getBoundingClientRect();
    if (motion.matches) {
      artwork.style.removeProperty("--parallax-offset");
      return;
    }
    if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
    const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
    artwork.style.setProperty("--parallax-offset", `${(progress - .5) * bounds.height * .24}px`);
  };
  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  motion.addEventListener?.("change", schedule);
  update();
}

function mountStickyHeader(profile, header, controls) {
  const avatar = profile.querySelector(".profile-avatar-link");
  const placeholder = document.createElement("span");
  placeholder.className = "home-avatar-placeholder";
  placeholder.setAttribute("aria-hidden", "true");
  avatar.before(placeholder);
  document.body.insertBefore(avatar, header);
  avatar.classList.add("home-floating-avatar");
  controls.classList.add("home-floating-controls");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let scheduled = false;

  const update = () => {
    scheduled = false;
    const anchor = placeholder.getBoundingClientRect();
    const narrow = window.innerWidth <= 600;
    const inset = narrow ? 16 : 20;
    const barHeight = narrow ? 68 : 72;
    const destinationY = (barHeight - 40) / 2;
    const documentTop = anchor.top + window.scrollY;
    const start = Math.max(0, documentTop - 180);
    const end = Math.max(start + 1, documentTop - 50);
    let progress = Math.max(0, Math.min(1, (window.scrollY - start) / (end - start)));
    if (motion.matches) progress = progress >= .5 ? 1 : 0;
    const eased = progress * progress * (3 - 2 * progress);
    const lerp = (start, end) => start + (end - start) * eased;
    const size = lerp(anchor.width, 40);
    avatar.style.width = `${size}px`;
    avatar.style.height = `${size}px`;
    avatar.style.setProperty("--avatar-halo-inset", `${-10 + 7 * eased}px`);
    avatar.style.setProperty("--avatar-orbit-opacity", String(1 - eased));
    avatar.style.setProperty("--avatar-border-width", `${lerp(4, 1.5)}px`);
    avatar.style.transform = `translate3d(${lerp(anchor.left, inset)}px, ${lerp(anchor.top, destinationY)}px, 0)`;

    const controlsWidth = controls.offsetWidth;
    const controlX = document.documentElement.clientWidth - inset - controlsWidth;
    const controlY = inset - window.scrollY;
    const barControlY = (barHeight - controls.offsetHeight) / 2;
    controls.style.transform = `translate3d(${controlX}px, ${lerp(controlY, barControlY)}px, 0)`;
    header.style.setProperty("--header-progress", eased);
    const visible = progress > 0;
    document.body.classList.toggle("home-header-visible", visible);
    header.setAttribute("aria-hidden", String(!visible));
  };
  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  motion.addEventListener?.("change", schedule);
  update();
}

function renderHomePage() {
  const fragment = document.createDocumentFragment();

  const space = document.createElement("div");
  space.className = "home-space";
  space.setAttribute("aria-hidden", "true");
  space.innerHTML = `<div class="home-space__stars"></div>
    <div class="home-space__planet"></div>
    <div class="home-space__rocket"><span class="home-space__trail"></span>
      <svg viewBox="0 0 48 48" width="48" height="48" focusable="false" aria-hidden="true">
        <path d="M15 31C14 23 20 10 34 5c2 14-6 24-14 27l-5-1Z" fill="#c6e8ff" stroke="#81bcf5" stroke-width="1.5"/>
        <circle cx="26" cy="16" r="3.5" fill="#376da7" stroke="#e4f5ff" stroke-width="1"/>
        <path d="M15 22 9 26l-2 7 9-2M24 30l-3 8 7-4 2-8" fill="#6faae5" stroke="#a4d5ff" stroke-width="1"/>
        <path d="M17 33c-1 4-3 7-7 9 1-4 3-7 5-9" fill="#b9e5ff"/>
      </svg>
    </div>`;

  const topControls = document.createElement("div");
  topControls.className = "top-controls";

  const sheetScreens = {
    main: {
      title: "Explore",
      render: ({ items, navigateToScreen, closeSheet }) => ({
        element: createMainMenuScreen(items, {
          navigateToScreen,
          closeSheet,
        }),
      }),
    },
    contact: {
      title: "Contact me",
      render: ({ closeSheet }) => createContactScreen({ closeSheet }),
    },
    projects: {
      title: "Projects",
      render: ({ closeSheet }) => createProjectsScreen({ closeSheet }),
    },
    blog: {
      title: "Blog",
      render: ({ closeSheet }) => createBlogScreen({ closeSheet }),
    },
    about: {
      title: "About",
      render: () => createAboutScreen(),
    },
  };

  const themeToggle = createThemeToggle();
  const menuTrigger = createMenuButton();
  const {
    overlay,
    sheet,
    dragHandle,
    closeButton,
    backButton,
    resetScreens,
    bindControls,
    navigateToScreen,
    goBack,
  } = createBottomSheetMenu({
    items: navigationMenuItems,
    screens: sheetScreens,
    initialScreenId: "main",
  });

  const profileContainer = document.createElement("div");
  profileContainer.classList.add("profile");
  profileContainer.innerHTML = createProfile();

  const collections = document.createElement("div");
  collections.classList.add("collections");

  const compactHeader = document.createElement("header");
  compactHeader.className = "home-sticky-header";
  compactHeader.setAttribute("aria-label", "Profile");
  compactHeader.setAttribute("aria-hidden", "true");
  compactHeader.inert = true;
  const compactName = document.createElement("span");
  compactName.className = "home-sticky-name";
  compactName.textContent = profileDetails.name;
  compactHeader.append(compactName);

  socialPlatforms.forEach((platform) => {
    const cardContainer = document.createElement("div");
    cardContainer.innerHTML = createCard(platform);
    collections.appendChild(cardContainer);
  });

  const footerArtwork = document.createElement("div");
  footerArtwork.className = "home-footer-art";
  footerArtwork.setAttribute("aria-hidden", "true");
  const footerImage = document.createElement("img");
  footerImage.src = "/assets/images/home-footer-landscape.png";
  footerImage.alt = "";
  footerImage.loading = "lazy";
  footerImage.decoding = "async";
  footerArtwork.append(footerImage);

  const dock = document.createElement("nav");
  dock.className = "home-dock";
  dock.setAttribute("aria-label", "Quick navigation");
  const dockIcons = {
    about: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c.4-4 2.9-6 7-6s6.6 2 7 6"/>',
    projects: '<rect x="3.5" y="4.5" width="7" height="7" rx="2"/><rect x="13.5" y="4.5" width="7" height="7" rx="2"/><rect x="3.5" y="14.5" width="7" height="5.5" rx="2"/><rect x="13.5" y="14.5" width="7" height="5.5" rx="2"/>',
    blog: '<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3v-12Z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
    contact: '<path d="M3.5 11.5 20.5 4l-4.8 16-4.1-6.1-8.1-2.4Z"/><path d="m11.6 13.9 8.9-9.9"/>',
  };
  const dockButtons = navigationMenuItems.filter(item => item.screenId && dockIcons[item.screenId]);
  dockButtons.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "home-dock__item";
    button.dataset.destination = item.screenId;
    button.title = item.title;
    button.setAttribute("aria-label", item.title);
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML = `<span class="home-dock__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${dockIcons[item.screenId]}</svg></span>`;
    button.addEventListener("click", () => {
      openSheet();
      navigateToScreen(item.screenId);
    });
    dock.append(button);
  });

  topControls.append(themeToggle, menuTrigger);

  fragment.append(space, compactHeader, topControls, overlay, profileContainer, collections, footerArtwork, dock);
  rootElement.appendChild(fragment);

  const { openSheet, closeSheet, pushHistory } = mountMenu(
    menuTrigger,
    overlay,
    sheet,
    dragHandle,
    closeButton,
    backButton,
    resetScreens,
    goBack,
  );

  bindControls({ closeSheet, pushHistory });

  mountThemeToggle(themeToggle);
  mountHomeLight(collections);
  mountStickyHeader(profileContainer, compactHeader, topControls);
  mountFooterParallax(footerArtwork);
}

renderHomePage();
