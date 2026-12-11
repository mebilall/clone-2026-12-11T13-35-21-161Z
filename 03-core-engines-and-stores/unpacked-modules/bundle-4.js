Object.defineProperty(window, '_initialUserTheme', {
  value: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? "darkDefault" : "light"
});