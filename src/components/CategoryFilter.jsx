import { categories } from '../data/photos'

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filter photographs by category"
    >
      {categories.map(category => (
        <button
          key={category.id}
          type="button"
          className="category-button"
          aria-pressed={selectedCategory === category.id}
          onClick={() => onCategoryChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}
