import { useEffect, useRef, useId } from 'react'

export default function PhotoLightbox({
  photo,
  onClose,
  fallbackFocusRef,
}) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const titleId = useId()
  const descriptionId = useId()

  const selectedPhotoId = photo?.id ?? null
  const isOpen = selectedPhotoId !== null

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    if (isOpen && !dialog.open) {
      previousFocusRef.current = document.activeElement
      dialog.showModal()
      closeButtonRef.current?.focus()
    }

    if (!isOpen && dialog.open) {
      dialog.close()

      const previousFocus = previousFocusRef.current

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body &&
        previousFocus.isConnected &&
        !dialog.contains(previousFocus)
      ) {
        previousFocus.focus()
      } else {
        fallbackFocusRef.current?.focus()
      }

      previousFocusRef.current = null
    }
  }, [isOpen, fallbackFocusRef])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  function handleNativeClose(event) {
    if (!event.currentTarget.open && isOpen) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="photo-lightbox"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={handleCancel}
      onClose={handleNativeClose}
    >
      <div className="lightbox-inner">
        <header className="lightbox-header">
          <span className="lightbox-brand">FRAME.</span>

          <button
            ref={closeButtonRef}
            type="button"
            className="lightbox-close"
            aria-label="Close lightbox"
            onClick={onClose}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        {photo && (
          <>
            <div className="lightbox-image-wrapper">
              <img
                src={photo.src}
                alt={photo.alt}
                width={1000}
                height={750}
                className="lightbox-image"
              />
            </div>

            <div className="lightbox-information">
              <span className="lightbox-category">
                {photo.category}
              </span>

              <h2 id={titleId}>{photo.title}</h2>

              <p id={descriptionId}>
                {photo.description}
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
