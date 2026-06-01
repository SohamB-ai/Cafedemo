import type { MenuItem } from '../data/menu'

export function MenuItemRow({ name, price, description, tags }: MenuItem) {
  return (
    <div className="group">
      <div className="flex justify-between items-end mb-2">
        <h3 className="font-display text-headline-md text-secondary group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="menu-leader" />
        <span className="font-body text-body-lg text-primary font-medium shrink-0">{price}</span>
      </div>
      <p className="text-body-md text-on-surface-variant">{description}</p>
      {tags && tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-secondary-container text-on-surface-variant rounded-full text-[10px] uppercase tracking-wider font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
