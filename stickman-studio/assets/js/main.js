(() => {
  "use strict";

  const config = window.STUDIO_CONFIG ?? {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* ---------- URL helpers ---------- */

  /** Returns a URL object, or null for placeholders, blanks and unsafe schemes. */
  function parseUrl(value) {
    const text = (value ?? "").trim();
    if (!text || /^\[.*\]$/.test(text)) return null;
    try {
      const url = new URL(text, location.href);
      return ["http:", "https:", "file:"].includes(url.protocol) ? url : null;
    } catch {
      return null;
    }
  }

  function youtubeId(value) {
    const url = parseUrl(value);
    if (!url) return null;
    const host = url.hostname.replace(/^(www|m|music)\./, "");
    let id = null;
    if (host === "youtu.be") id = url.pathname.split("/")[1];
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
    }
    return /^[\w-]{11}$/.test(id ?? "") ? id : null;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Older browsers, and pages not served over HTTPS.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;top:0;opacity:0";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      return copied;
    }
  }

  /* ---------- Notice (download status and errors) ---------- */

  const notice = $("#notice");
  const noticeText = $("#notice-text");
  const noticeAction = $("#notice-action");
  let noticeTimer;

  function hideNotice() {
    clearTimeout(noticeTimer);
    notice.classList.remove("is-open");
  }

  function showNotice(message, { error = false, action } = {}) {
    clearTimeout(noticeTimer);
    notice.classList.toggle("is-error", error);
    notice.classList.add("is-open");
    noticeText.textContent = message;
    noticeAction.hidden = !action;
    noticeAction.textContent = action?.label ?? "";
    noticeAction.onclick = action?.run ?? null;
    // Errors stay until dismissed, so nobody misses why a download failed.
    if (!error) noticeTimer = setTimeout(hideNotice, 9000);
  }

  $("#notice-close").addEventListener("click", hideNotice);

  /* ---------- Downloads ---------- */

  /** Checks a file on this site before downloading it. Returns an error message or null. */
  async function checkFile(url, name) {
    try {
      const response = await fetch(url, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(10000) });
      if (response.ok || response.status === 405) return null;
      return response.status === 404
        ? `The ${name} file couldn't be found. Please try again later.`
        : `The ${name} download failed (error ${response.status}). Please try again.`;
    } catch {
      return `The ${name} download couldn't start. Check your connection and try again.`;
    }
  }

  function saveFile(url) {
    const link = document.createElement("a");
    link.href = url.href;
    link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
  }

  async function downloadLocal(button, url, name) {
    if (button.getAttribute("aria-busy") === "true") return;
    button.setAttribute("aria-busy", "true");
    const problem = await checkFile(url, name);
    button.removeAttribute("aria-busy");
    if (problem) {
      showNotice(problem, { error: true, action: { label: "Try again", run: () => downloadLocal(button, url, name) } });
      return;
    }
    saveFile(url);
    showNotice(`Your ${name} download has started. Check your downloads folder.`);
  }

  function setupDownload(button) {
    const { name = "file", url: value } = config.downloads?.[button.dataset.download] ?? {};
    const url = parseUrl(value);
    const external = url && url.origin !== location.origin;

    if (url) button.href = url.href;
    if (external) {
      button.target = "_blank";
      button.rel = "noopener";
    }

    button.addEventListener("click", (event) => {
      if (!url) {
        event.preventDefault();
        showNotice(`The ${name} isn't available to download yet. Please check back soon.`, { error: true });
      } else if (!navigator.onLine && url.protocol !== "file:") {
        event.preventDefault();
        showNotice(`You're offline. Reconnect, then download the ${name} again.`, { error: true });
      } else if (external) {
        // Browsers don't let a page check files on another site, so offer a way out instead.
        showNotice(`Opening the ${name} in a new tab. Nothing happening?`, {
          action: {
            label: "Copy link",
            run: async () => showNotice((await copyText(url.href)) ? "Link copied. Paste it into a new tab." : url.href),
          },
        });
      } else if (url.protocol !== "file:") {
        event.preventDefault();
        downloadLocal(button, url, name);
      }
    });
  }

  $$("[data-download]").forEach(setupDownload);

  /* ---------- Configured links ---------- */

  const channel = $("#youtube-link");
  const channelUrl = parseUrl(config.youtubeChannelUrl);
  if (channelUrl) {
    channel.href = channelUrl.href;
    channel.target = "_blank";
    channel.rel = "noopener noreferrer";
  } else {
    channel.addEventListener("click", (event) => {
      event.preventDefault();
      showNotice("The YouTube channel link hasn't been added yet.", { error: true });
    });
  }

  /* ---------- Tutorial video (the player only loads when asked for) ---------- */

  const videoId = youtubeId(config.tutorialVideoUrl);
  if (videoId) {
    const frame = $("#video");
    const play = $("#video-play");
    const thumb = new Image();
    thumb.alt = "";
    thumb.loading = "lazy";
    thumb.className = "video-thumb";
    const fallback = () => { thumb.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`; };
    thumb.addEventListener("error", fallback, { once: true });
    // YouTube answers with a tiny grey image when there is no large thumbnail.
    thumb.addEventListener("load", () => { if (thumb.naturalWidth <= 120) fallback(); }, { once: true });
    thumb.src = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
    $("#video-empty").replaceWith(thumb);
    play.hidden = false;
    play.addEventListener("click", () => {
      const player = document.createElement("iframe");
      player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      player.title = "Stickman Studio step-by-step tutorial";
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;
      frame.replaceChildren(player);
      player.focus();
    });
  }

  /* ---------- Copy command ---------- */

  const copyButton = $("#copy-command");
  let copyTimer;
  copyButton.addEventListener("click", async () => {
    const copied = await copyText($("#command").textContent.trim());
    copyButton.textContent = copied ? "Copied" : "Press Ctrl+C";
    if (!copied) getSelection().selectAllChildren($("#command"));
    $("#copy-status").textContent = copied ? "Command copied to clipboard" : "Copy failed. The command is selected.";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyButton.textContent = "Copy";
      $("#copy-status").textContent = "";
    }, 2500);
  });

  /* ---------- Mobile menu ---------- */

  const menuButton = $("#menu-button");
  const menu = $("#menu");
  const setMenu = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (event) => { if (!event.target.closest(".nav")) setMenu(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
    hideNotice();
  });

  /* ---------- Scroll reveal and sticky mobile button ---------- */

  const revealer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add("is-visible");
      revealer.unobserve(target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((element) => revealer.observe(element));

  // The sticky button steps aside wherever a download button is already on screen.
  const sticky = $("#sticky-cta");
  const onScreen = new Set();
  const stickyWatcher = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => onScreen[isIntersecting ? "add" : "delete"](target));
    const show = onScreen.size === 0;
    sticky.classList.toggle("is-visible", show);
    sticky.inert = !show;
  });
  $$("[data-hides-sticky]").forEach((element) => stickyWatcher.observe(element));

  /* ---------- Reminder for the site owner ---------- */

  const unset = [
    ...Object.entries(config.downloads ?? {}).filter(([, file]) => !parseUrl(file.url)).map(([key]) => `downloads.${key}`),
    ...(videoId ? [] : ["tutorialVideoUrl"]),
    ...(channelUrl ? [] : ["youtubeChannelUrl"]),
  ];
  if (unset.length) console.warn(`Stickman Studio: still to set in assets/js/config.js: ${unset.join(", ")}`);
})();
