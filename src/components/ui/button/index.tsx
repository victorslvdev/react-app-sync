import {
  Button as PrimeButton,
  ButtonProps as PrimeButtonProps,
} from 'primereact/button'
import { twMerge } from 'tailwind-merge'

import { Loading } from '@/components/ui/loading'

export type ButtonProps = {
  loading?: boolean
} & Omit<PrimeButtonProps, 'icon' | 'label'>

export const Button = ({
  loading,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) => {
  return (
    <PrimeButton
      className={twMerge('min-h-12 justify-center', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loading /> : children}
    </PrimeButton>
  )
}
