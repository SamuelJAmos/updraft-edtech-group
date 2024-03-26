// lib/smoothScroll.ts
export function smoothScroll(selector: string, offset: number = 0): void {
  const target = document.querySelector(selector) as HTMLElement;

  if (target) {
    const targetPosition = target.offsetTop - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
  }
}