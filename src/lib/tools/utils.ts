export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  const value = bytes / 1024 ** i;
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

// GA4 mein download ka event bhejta hai (file ka naam nahi jata).
function trackDownload() {
  const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
  gtag?.("event", "tool_download", { tool_name: window.location.pathname });
}

export function downloadBlob(blob: Blob, filename: string) {
  trackDownload();

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  a.style.display = "none";

  document.body.appendChild(a);
  a.click();
  a.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);
}