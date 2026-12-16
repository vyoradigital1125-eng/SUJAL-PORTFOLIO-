export function scrollToSection(sectionId: string) {
  const cleanId = sectionId.replace(/^#/, '');
  const el = document.getElementById(cleanId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (window.location.pathname !== '/') {
    window.location.href = `/#${cleanId}`;
  }
}
