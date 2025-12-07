type ToastType = 'success' | 'error' | 'info'

interface ToastOptions {
  message: string
  type: ToastType
  duration?: number
}

export const toast = {
  show({ message, type, duration = 3000 }: ToastOptions) {
    const existingContainer = document.getElementById('toast-container')
    let container = existingContainer

    if (!container) {
      container = document.createElement('div')
      container.id = 'toast-container'
      container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `
      document.body.appendChild(container)
    }

    const toast = document.createElement('div')
    toast.style.cssText = `
      padding: 16px 24px;
      border-radius: 8px;
      color: white;
      font-weight: 600;
      box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
      animation: slideIn 0.3s ease-out;
      min-width: 300px;
      background-color: ${type === 'error' ? '#ef4444' : type === 'success' ? '#22c55e' : '#3b82f6'};
    `
    toast.textContent = message

    const style = document.createElement('style')
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)

    container.appendChild(toast)

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out'
      setTimeout(() => {
        container?.removeChild(toast)
        if (container?.children.length === 0) {
          document.body.removeChild(container)
        }
      }, 300)
    }, duration)
  },

  success(message: string) {
    this.show({ message, type: 'success' })
  },

  error(message: string) {
    this.show({ message, type: 'error' })
  },

  info(message: string) {
    this.show({ message, type: 'info' })
  },
}

