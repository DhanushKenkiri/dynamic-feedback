import { askAI } from "./providers";
import { popupCss } from "./styles/popupCss";
import type {
  FeedbackEvent,
  FeedbackLoopConfig,
  FeedbackLoopController,
  FeedbackMode,
} from "./types";

const DEFAULT_SELECTORS = [
  "button",
  "a",
  "[role='button']",
  "input[type='submit']",
  "input[type='button']",
  "[data-feedback-trigger='true']",
];

function injectCss(): void {
  if (document.getElementById("ofl-style")) {
    return;
  }
  const style = document.createElement("style");
  style.id = "ofl-style";
  style.textContent = popupCss;
  document.head.appendChild(style);
}

function id(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function selectorOf(el: Element): string {
  const parts: string[] = [];
  let cur: Element | null = el;
  for (let i = 0; cur && i < 3; i += 1) {
    const tag = cur.tagName.toLowerCase();
    const cid = cur.id ? `#${cur.id}` : "";
    const cls = (cur.className || "")
      .toString()
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((x) => `.${x}`)
      .join("");
    parts.unshift(`${tag}${cid}${cls}`);
    cur = cur.parentElement;
  }
  return parts.join(" > ");
}

async function persistEvent(config: FeedbackLoopConfig, event: FeedbackEvent): Promise<void> {
  if (config.onEvent) {
    await config.onEvent(event);
  }
  if (config.storageEndpoint) {
    await fetch(config.storageEndpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ projectId: config.projectId, event }),
    });
  }
}

export function createFeedbackLoop(config: FeedbackLoopConfig): FeedbackLoopController {
  injectCss();

  let mode: FeedbackMode = config.initialMode ?? "off";
  let running = false;
  let lastAction = "";
  let lastSelector = "";
  let selectedRating = 0;

  const fab = document.createElement("button");
  fab.className = "ofl-fab";
  fab.textContent = mode === "on" ? "Exit Feedback Mode" : "Enable Feedback Mode";

  const introOverlay = document.createElement("div");
  introOverlay.className = "ofl-overlay";
  introOverlay.innerHTML = `
    <div class="ofl-card">
      <div class="ofl-head">
        <h3 class="ofl-title">Dynamic Feedback Mode</h3>
        <p class="ofl-sub">${
          config.introCaption ??
          "We created a smart feedback mode that asks for quick input whenever users click important actions."
        }</p>
      </div>
      <div class="ofl-body">
        <video class="ofl-video" controls preload="metadata" playsinline src="${config.introVideoUrl ?? ""}"></video>
        <div class="ofl-actions">
          <button class="ofl-btn" data-intro-close="1">Later</button>
          <button class="ofl-btn ofl-primary" data-intro-enable="1">Enable Mode</button>
        </div>
        <div class="ofl-help">Tip: richer context and action-level feedback produce better AI summaries.</div>
      </div>
    </div>
  `;

  const feedbackOverlay = document.createElement("div");
  feedbackOverlay.className = "ofl-overlay";
  feedbackOverlay.innerHTML = `
    <div class="ofl-card">
      <div class="ofl-head">
        <h3 class="ofl-title">Quick Feedback</h3>
        <p class="ofl-sub">What did you like or want improved before continuing?</p>
      </div>
      <div class="ofl-body">
        <div class="ofl-pills"></div>
        <div class="ofl-rating">
          <button class="ofl-rate" data-rate="1">1</button>
          <button class="ofl-rate" data-rate="2">2</button>
          <button class="ofl-rate" data-rate="3">3</button>
          <button class="ofl-rate" data-rate="4">4</button>
          <button class="ofl-rate" data-rate="5">5</button>
        </div>
        <textarea class="ofl-area" placeholder="Share concise feedback..."></textarea>
        <div class="ofl-actions">
          <button class="ofl-btn" data-skip="1">Skip</button>
          <button class="ofl-btn" data-ai="1">AI Assist</button>
          <button class="ofl-btn ofl-primary" data-submit="1">Save Feedback</button>
        </div>
      </div>
    </div>
  `;

  const pillsHost = feedbackOverlay.querySelector(".ofl-pills") as HTMLDivElement;
  const textarea = feedbackOverlay.querySelector(".ofl-area") as HTMLTextAreaElement;
  const rates = Array.from(feedbackOverlay.querySelectorAll(".ofl-rate")) as HTMLButtonElement[];

  const quickPrompts =
    config.quickPrompts ?? [
      "What did you like most?",
      "What felt confusing?",
      "What should improve before next step?",
      "Did this help your goal?",
    ];

  for (const q of quickPrompts) {
    const pill = document.createElement("button");
    pill.className = "ofl-pill";
    pill.textContent = q;
    pill.addEventListener("click", () => {
      textarea.value = q;
    });
    pillsHost.appendChild(pill);
  }

  function markRating(value: number): void {
    selectedRating = value;
    for (const r of rates) {
      r.classList.toggle("ofl-active", Number(r.dataset.rate) === value);
    }
  }

  function close(overlay: HTMLDivElement): void {
    overlay.classList.remove("ofl-visible");
  }

  function open(overlay: HTMLDivElement): void {
    overlay.classList.add("ofl-visible");
  }

  async function submitFeedback(skipped = false): Promise<void> {
    const event: FeedbackEvent = {
      id: id(),
      timestamp: new Date().toISOString(),
      url: window.location.href,
      pageTitle: document.title,
      actionText: lastAction,
      actionSelector: lastSelector,
      rating: skipped ? undefined : selectedRating || undefined,
      feedback: skipped ? undefined : textarea.value.trim() || undefined,
      metadata: {
        skipped,
      },
    };

    await persistEvent(config, event);
    textarea.value = "";
    markRating(0);
    close(feedbackOverlay);
  }

  async function aiAssist(): Promise<void> {
    if (!config.ai) {
      return;
    }
    const suggestion = await askAI(
      config.ai,
      `Action: ${lastAction}\nSelector: ${lastSelector}\nPage: ${window.location.href}\nUser draft: ${textarea.value}\nWrite a concise helpful UX feedback note from this context.`,
    );
    if (suggestion) {
      textarea.value = suggestion;
    }
  }

  function isTrackable(el: Element): boolean {
    const include = config.includeSelectors ?? DEFAULT_SELECTORS;
    const exclude = config.excludeSelectors ?? [];
    if (exclude.some((x) => el.closest(x))) {
      return false;
    }
    return include.some((x) => el.closest(x));
  }

  async function clickListener(ev: MouseEvent): Promise<void> {
    if (mode !== "on") {
      return;
    }
    const target = ev.target as Element | null;
    if (!target || !isTrackable(target)) {
      return;
    }
    const actionable = target.closest("button, a, [role='button'], input") ?? target;
    lastAction = (actionable.textContent || actionable.getAttribute("aria-label") || actionable.nodeName).trim();
    lastSelector = selectorOf(actionable);
    open(feedbackOverlay);
  }

  async function setMode(next: FeedbackMode): Promise<void> {
    mode = next;
    fab.textContent = mode === "on" ? "Exit Feedback Mode" : "Enable Feedback Mode";
    if (config.onModeChange) {
      config.onModeChange(mode);
    }
    await persistEvent(config, {
      id: id(),
      timestamp: new Date().toISOString(),
      url: window.location.href,
      pageTitle: document.title,
      actionText: "mode_change",
      actionSelector: "feedback_mode",
      metadata: { mode },
    });
  }

  fab.addEventListener("click", () => {
    void setMode(mode === "on" ? "off" : "on");
  });

  introOverlay.addEventListener("click", (ev) => {
    const target = ev.target as HTMLElement;
    if (target.dataset.introEnable) {
      void setMode("on");
      close(introOverlay);
    }
    if (target.dataset.introClose) {
      close(introOverlay);
    }
  });

  feedbackOverlay.addEventListener("click", (ev) => {
    const target = ev.target as HTMLElement;
    if (target.dataset.submit) {
      void submitFeedback(false);
    }
    if (target.dataset.skip) {
      void submitFeedback(true);
    }
    if (target.dataset.ai) {
      void aiAssist();
    }
    if (target.dataset.rate) {
      markRating(Number(target.dataset.rate));
    }
  });

  function start(): void {
    if (running) {
      return;
    }
    running = true;
    document.body.appendChild(fab);
    document.body.appendChild(introOverlay);
    document.body.appendChild(feedbackOverlay);
    document.addEventListener("click", clickListener, true);
    open(introOverlay);
  }

  function stop(): void {
    if (!running) {
      return;
    }
    running = false;
    document.removeEventListener("click", clickListener, true);
    close(introOverlay);
    close(feedbackOverlay);
    fab.remove();
    introOverlay.remove();
    feedbackOverlay.remove();
  }

  function destroy(): void {
    stop();
  }

  return {
    start,
    stop,
    setMode: (m) => {
      void setMode(m);
    },
    openIntro: () => open(introOverlay),
    destroy,
  };
}

export * from "./types";

if (typeof window !== "undefined") {
  (window as unknown as { OpenFeedbackLoop?: { createFeedbackLoop: typeof createFeedbackLoop } }).OpenFeedbackLoop = {
    createFeedbackLoop,
  };
}
