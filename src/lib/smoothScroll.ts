// lib/smoothScroll.ts
export function smoothScroll(selector: string, offset: number = 0): void {
  const target = document.querySelector(selector) as HTMLElement;
  const navbarHeight = 96;

  if (target) {
    const targetPosition = target.offsetTop - navbarHeight - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
  }
}