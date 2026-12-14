try {
  const dark = localStorage.getItem('moodiac-theme') === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
} catch {
  document.documentElement.dataset.theme = 'light';
}