import { Card } from 'primereact/card'
import { Skeleton } from 'primereact/skeleton'
import { useState } from 'react'

const Item = () => {
  const randomWidth = Math.random() * (10 - 5) + 8
  const [maxWidth] = useState(randomWidth)

  return (
    <div className="flex h-20 w-full">
      <Skeleton
        height="100%"
        width="5rem"
        borderRadius="0"
        className="aspect-square w-20 shrink-0 rounded-none"
        animation="none"
      />
      <div className="flex w-full flex-col p-4">
        <Skeleton
          pt={{
            root: {
              style: {
                maxWidth: `${maxWidth}rem`,
              },
            },
          }}
        />
        <Skeleton height=".8rem" className="max-w-46 opacity-50" />
      </div>
    </div>
  )
}

export const UsersListCardSkeleton = () => {
  return (
    <Card
      className="overflow-hidden rounded-2xl!"
      pt={{
        body: { className: '!p-0 !rounded-2xl' },
        content: { className: '!p-0 divide-y divide-gray-700' },
      }}
    >
      {Array.from({ length: 20 }).map((_, index) => (
        <Item key={index} />
      ))}
    </Card>
  )
}
