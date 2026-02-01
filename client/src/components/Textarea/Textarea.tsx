import { type ComponentPropsWithoutRef, forwardRef, useId } from 'react'
import styles from './Textarea.module.css'

interface TextareaProps extends ComponentPropsWithoutRef<'textarea'> {
  label?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, ...props }, ref) => {
    const id = useId()
    const textareaId = props.id ?? id

    return (
      <div className={styles.wrapper}>
        {label && (
          <label htmlFor={textareaId} className={styles.label}>
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={`${styles.textarea} ${className ?? ''}`}
          {...props}
        />
      </div>
    )
  },
)
