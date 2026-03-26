export type AIProvider = "openai" | "anthropic" | "gemini" | "groq" | "openai-compatible";

export type FeedbackMode = "off" | "on";

export interface FeedbackEvent {
  id: string;
  timestamp: string;
  url: string;
  pageTitle: string;
  actionText: string;
  actionSelector: string;
  rating?: number;
  feedback?: string;
  promptUsed?: string;
  metadata?: Record<string, unknown>;
}

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
  endpoint?: string;
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
}

export interface FeedbackLoopConfig {
  projectId: string;
  ai?: AIConfig;
  initialMode?: FeedbackMode;
  introVideoUrl?: string;
  introCaption?: string;
  mountZIndex?: number;
  includeSelectors?: string[];
  excludeSelectors?: string[];
  storageEndpoint?: string;
  onEvent?: (event: FeedbackEvent) => Promise<void> | void;
  onModeChange?: (mode: FeedbackMode) => void;
  quickPrompts?: string[];
  ui?: {
    theme?: "dark" | "light";
    accent?: string;
  };
}

export interface FeedbackLoopController {
  start: () => void;
  stop: () => void;
  setMode: (mode: FeedbackMode) => void;
  openIntro: () => void;
  destroy: () => void;
}
