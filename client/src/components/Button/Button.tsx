import { type ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'

type ButtonVariant = 'default' | 'secondary' | 'danger'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
}

export const Button = ({
  variant = 'default',
  className,
  ...props
}: ButtonProps) => {
  const variantStyle = styles[variant]
  return (
    <button
      className={`${styles.button} ${variantStyle} ${className ?? ''}`}
      {...props}
    />
  )
}
