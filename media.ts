declare global {
  interface Window {
    tripAssets?: Record<string, string>;
  }
}

// The standalone file embeds its assets. GitHub Pages reuses the tracked public folder.
export function media(name: string) {
  return (
    window.tripAssets?.[name] ??
    (document.documentElement.dataset.assets || "./") + name
  );
}
