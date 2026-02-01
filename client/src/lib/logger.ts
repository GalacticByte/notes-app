/**
 * Error logging wrapper.
 */
export const logError = (
  error: unknown,
  context?: Record<string, unknown>,
): void => {
  // Dev: log to console for debugging
  if (import.meta.env.DEV) {
    console.error(
      '[Error Logged]:',
      error,
      context ? `\nContext: ${JSON.stringify(context)}` : '',
    )
  }
}

/**
 * Helper to extract error message from whatever was thrown.
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  return 'An unknown error occurred.'
}
