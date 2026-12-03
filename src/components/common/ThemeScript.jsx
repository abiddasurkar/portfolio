export function ThemeScript() {
  const script = `
    (function() {
      try {
        localStorage.removeItem('theme');
        var override = localStorage.getItem('portfolio-theme-override');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var dark = override === 'dark' ? true : override === 'light' ? false : prefersDark;
        document.documentElement.classList.toggle('dark', dark);
      } catch (e) {}
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
