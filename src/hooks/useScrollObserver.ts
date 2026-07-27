import { useEffect } from 'react';

export function useScrollObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        let delayIndex = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target instanceof HTMLElement) {
              entry.target.style.animationDelay = `${delayIndex * 150}ms`;
              delayIndex++;
            }
            entry.target.classList.add('animate-fade-in-up');
            // Wait for animation to finish before removing the class, or just keep it
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '50px',
        threshold: 0.1,
      }
    );

    // Initial observation
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    // Observe future elements (if any dynamic rendering happens)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.classList.contains('animate-on-scroll')) {
              observer.observe(node);
            }
            // Check children
            const childElements = node.querySelectorAll('.animate-on-scroll');
            childElements.forEach((child) => observer.observe(child));
          }
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
