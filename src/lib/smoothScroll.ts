export function smoothScroll(href: string): void {
        const target = document.querySelector(href) as HTMLElement;
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth',
            });
        }
    }
