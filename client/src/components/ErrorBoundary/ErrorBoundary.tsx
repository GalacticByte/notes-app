import { Component, type ErrorInfo, type ReactNode } from 'react'
import { logError } from '../../lib/logger'
import { Button } from '../Button/Button'
import styles from './ErrorBoundary.module.css'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to an error reporting service
    logError(error, {
      context: 'ErrorBoundary',
      componentStack: errorInfo.componentStack,
    })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.container}>
          <h2 className={styles.title}>Coś poszło nie tak</h2>
          <p className={styles.message}>
            Wystąpił nieoczekiwany błąd podczas wyświetlania tego elementu.
          </p>
          <div style={{ width: 'auto' }}>
            <Button onClick={() => globalThis.location.reload()}>
              Odśwież stronę
            </Button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
