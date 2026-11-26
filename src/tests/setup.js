import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})

if (typeof HTMLDialogElement !== 'undefined') {
  if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
    Object.defineProperty(
      HTMLDialogElement.prototype,
      'showModal',
      {
        configurable: true,
        writable: true,
        value() {
          this.setAttribute('open', '')
        },
      }
    )
  }

  if (typeof HTMLDialogElement.prototype.close !== 'function') {
    Object.defineProperty(
      HTMLDialogElement.prototype,
      'close',
      {
        configurable: true,
        writable: true,
        value() {
          if (!this.hasAttribute('open')) {
            return
          }

          this.removeAttribute('open')
          this.dispatchEvent(new Event('close'))
        },
      }
    )
  }
}
