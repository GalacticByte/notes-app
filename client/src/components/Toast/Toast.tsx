import { useEffect } from 'react'
import styles from './Toast.module.css'

export interface ToastMessage {
  message: string
  type: 'success' | 'error'
}

interface ToastProps extends ToastMessage {
  onClose: () => void
  duration?: number
}

export const Toast = ({
  message,
  type = 'error',
  onClose,
  duration = 3000,
}: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert">
      {message}
    </div>
  )
}
