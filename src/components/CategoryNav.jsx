import { useEffect, useRef } from 'react';

export default function CategoryNav({ categories, activeCategory, onSelect }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    const track = scrollRef.current;
    const active = track?.querySelector('[aria-pressed="true"]');
    if (!track || !active) return;
    const delta = active.getBoundingClientRect().left - track.getBoundingClientRect().left;
    if (delta < 0 || delta + active.offsetWidth > track.clientWidth) {
      track.scrollTo({ left: track.scrollLeft + delta - (track.clientWidth - active.offsetWidth) / 2, behavior: 'auto' });
    }
  }, [activeCategory]);

  return (
    <nav className="category-nav" aria-label="Categorias do cardápio">
      <div className="category-nav-inner">
        <span className="category-label">Categorias</span>

        <div className="category-scroll" ref={scrollRef}>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={activeCategory === category.id ? 'active' : ''}
              aria-pressed={activeCategory === category.id}
              onClick={() => onSelect(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
