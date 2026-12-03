import { useEffect, useState } from 'react';

/** Tracks which section currently crosses the viewport centre. */
export function useActiveSection(ids: string[], onChange?: (id: string) => void): string {
  const [active, setActive] = useState(ids[0] ?? 'home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActive(id);
            onChange?.(id);
          }
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(',')]);

  return active;
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
