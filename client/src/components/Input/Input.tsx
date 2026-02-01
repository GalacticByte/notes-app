import { type ComponentPropsWithoutRef, forwardRef, useId } from 'react'
import styles from './Input.module.css'

interface InputProps extends ComponentPropsWithoutRef<'input'> {
  label?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, ...props }, ref) => {
    const id = useId()
    const inputId = props.id ?? id

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`${styles.input} ${className ?? ''}`}
          {...props}
        />
      </div>
    )
  },
)
