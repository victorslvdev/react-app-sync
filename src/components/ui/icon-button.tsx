import { twMerge } from 'tailwind-merge'

import { Button, ButtonProps } from '@/components/ui/button'

export type IconButtonProps = Omit<
  ButtonProps,
  'icon' | 'label' | 'rounded' | 'size' | 'text'
> & {
  size?: 'small' | 'medium' | 'large'
}

export const IconButton = ({
  size = 'medium',
  children,
  className,
  ...props
}: IconButtonProps) => {
  return (
    <Button
      className={twMerge(
        'flex aspect-square h-fit min-h-0 shrink-0 items-center justify-center p-0!',
        className,
        size === 'small' && 'w-6 *:size-4',
        size === 'medium' && 'w-10 *:size-5',
        size === 'large' && 'w-14 *:size-6'
      )}
      text
      rounded
      {...props}
    >
      {children}
    </Button>
  )
}
