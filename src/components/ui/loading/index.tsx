import styles from './loading.module.css'
import { HTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

export type LoadingProps = {} & HTMLAttributes<HTMLDivElement>

export const Loading = ({ className, ...props }: LoadingProps) => {
  return (
    <div
      className={twMerge(
        `${styles.loader} absolute flex max-h-[.6rem] items-center`,
        className
      )}
      {...props}
    >
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  )
}
