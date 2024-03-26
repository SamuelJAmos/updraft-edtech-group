export function smoothScroll(href: string, offset: number = 0): void {
    const target = document.querySelector(href) as HTMLElement;
    if (target) {
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  }