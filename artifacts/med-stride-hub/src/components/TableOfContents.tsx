import { useEffect, useState } from "react";

interface Section {
  id: string;
  title: string;
}

export function TableOfContents({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="فهرس المقال" className="text-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4 font-medium">
        محتوى المقال
      </p>
      <div className="gold-rule mb-5" />
      <ul className="space-y-3">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`group flex items-start gap-3 transition-colors duration-300 leading-relaxed ${
                active === s.id
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`mt-2 inline-block h-px transition-all duration-300 ${
                  active === s.id
                    ? "w-6 bg-[var(--gold)]"
                    : "w-3 bg-border group-hover:w-5 group-hover:bg-[var(--gold-soft)]"
                }`}
              />
              <span className="flex-1">
                <span className="block text-[0.7rem] text-[var(--gold-deep)] mb-0.5 font-medium tracking-wider">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
