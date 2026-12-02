declare global {
  interface Window {
    __brightAppBooted?: boolean;
  }
}

export function hasAppBooted(): boolean {
  if (typeof window === "undefined") return false;
  return window.__brightAppBooted === true;
}

export function markAppBooted(): void {
  if (typeof window === "undefined") return;
  window.__brightAppBooted = true;
}
