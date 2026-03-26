export const popupCss = `
.ofl-fab {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 2147483000;
  border: none;
  border-radius: 999px;
  padding: 10px 14px;
  font: 600 13px/1.2 ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;
  color: #ffffff;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  box-shadow: 0 8px 24px rgba(76, 29, 149, 0.38);
  cursor: pointer;
}

.ofl-overlay {
  position: fixed;
  inset: 0;
  background: rgba(7, 10, 18, 0.58);
  z-index: 2147483001;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.ofl-overlay.ofl-visible {
  display: flex;
}

.ofl-card {
  width: min(640px, 100%);
  background: #121522;
  color: #eef2ff;
  border-radius: 16px;
  border: 1px solid rgba(129, 140, 248, 0.4);
  box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.35) inset, 0 24px 80px rgba(30, 27, 75, 0.52);
  overflow: hidden;
}

.ofl-head {
  padding: 16px 18px 8px;
}

.ofl-title {
  margin: 0;
  font: 700 18px/1.25 ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;
}

.ofl-sub {
  margin: 6px 0 0;
  color: #c7d2fe;
  font: 400 13px/1.45 ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;
}

.ofl-body {
  padding: 8px 18px 16px;
}

.ofl-pills {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 10px 0;
}

.ofl-pill {
  border: 1px solid rgba(99, 102, 241, 0.5);
  background: rgba(79, 70, 229, 0.12);
  color: #e0e7ff;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
}

.ofl-area {
  width: 100%;
  min-height: 96px;
  border: 1px solid rgba(129, 140, 248, 0.45);
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.8);
  color: #f8fafc;
  font: 400 14px/1.45 ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto;
  padding: 10px;
  resize: vertical;
}

.ofl-rating {
  margin: 12px 0;
  display: flex;
  gap: 8px;
}

.ofl-rate {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid rgba(129, 140, 248, 0.45);
  background: rgba(30, 41, 59, 0.7);
  color: #e2e8f0;
  cursor: pointer;
}

.ofl-rate.ofl-active {
  background: #4f46e5;
  border-color: #6366f1;
  color: #fff;
}

.ofl-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 12px;
}

.ofl-btn {
  border: 1px solid rgba(148, 163, 184, 0.4);
  border-radius: 10px;
  padding: 8px 12px;
  background: rgba(15, 23, 42, 0.7);
  color: #e2e8f0;
  cursor: pointer;
}

.ofl-btn.ofl-primary {
  border-color: #6366f1;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  color: #fff;
}

.ofl-video {
  width: 100%;
  border-radius: 12px;
  border: 1px solid rgba(99, 102, 241, 0.38);
  margin-top: 10px;
}

.ofl-help {
  margin-top: 8px;
  font-size: 12px;
  color: #a5b4fc;
}
`;
