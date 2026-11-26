import { useSearchParams } from 'react-router-dom'
import { categories, photos } from '../data/photos'

const validCategories = new Set(
  categories.map(category => category.id)
)

const photoMap = new Map(
  photos.map(photo => [photo.id, photo])
)

export default function useGalleryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawCategory = searchParams.get('category')
  const rawPhotoId = searchParams.get('photoId')

  const selectedCategory = validCategories.has(rawCategory)
    ? rawCategory
    : 'all'

  const selectedPhoto = photoMap.get(rawPhotoId) ?? null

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

  function openPhoto(photoId) {
    if (!photoMap.has(photoId)) {
      return
    }

    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('photoId', photoId)

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams)
    }
  }

  function closePhoto() {
    if (!searchParams.has('photoId')) {
      return
    }

    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('photoId')

    setSearchParams(nextParams)
  }

  return {
    selectedCategory,
    selectedPhoto,
    selectedPhotoId: selectedPhoto?.id ?? null,
    setCategory,
    openPhoto,
    closePhoto,
  }
}
