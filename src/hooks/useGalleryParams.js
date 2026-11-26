import { useSearchParams } from 'react-router-dom'
import { categories } from '../data/photos'

const validCategories = new Set(
  categories.map(category => category.id)
)

export default function useGalleryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawCategory = searchParams.get('category')

  const selectedCategory = validCategories.has(rawCategory)
    ? rawCategory
    : 'all'

  function setCategory(category) {
    if (!validCategories.has(category)) {
      return
    }

    const nextParams = new URLSearchParams(searchParams)

    if (category === 'all') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', category)
    }

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams)
    }
  }

  return {
    selectedCategory,
    setCategory,
  }
}
