import { AnimatePresence, motion } from 'framer-motion'
import { Pencil, Trash } from 'lucide-react'
import { Card } from 'primereact/card'
import { twMerge } from 'tailwind-merge'

import { IconButton } from '@/components/ui/icon-button'
import { User } from '@/graphql/schema'

type UserListProps = {
  users: User[]
  onWantEdit?: (user: User) => void
  onWantDelete?: (user: User) => void
} & React.ComponentProps<typeof Card>

export const UsersListCard = ({
  users,
  className,
  onWantEdit,
  onWantDelete,
  ...props
}: UserListProps) => {
  const hasUsers = users.length > 0

  return (
    <Card
      pt={{
        root: {
          className: twMerge('p-0! rounded-2xl! overflow-hidden', className),
        },
        body: { className: '!p-0' },
        content: { className: '!p-0' },
      }}
      {...props}
    >
      {!hasUsers && (
        <div className="p-4 py-20 text-center">
          <h1 className="text-xl font-bold">Nenhum usuário cadastrado.</h1>
          <p className="text-gray-400">
            Por favor, adicione um novo usuário para começar.
          </p>
        </div>
      )}
      {hasUsers && (
        <ul className="divide w-full divide-y divide-gray-700">
          <AnimatePresence>
            {users.map((user) => (
              <motion.li
                key={user.id}
                className="se flex h-20 w-full items-center overflow-hidden"
                exit={{
                  height: 0,
                  opacity: 0.0,
                  scale: 0.5,
                }}
              >
                <img
                  src={user.avatar}
                  className="aspect-square h-full shrink-0 bg-zinc-500 object-cover select-none"
                />
                <div className="flex w-full min-w-0 flex-col justify-center p-4">
                  <h2 className="leading-none font-bold">{user.name}</h2>
                  <p className="overflow-hidden text-sm leading-5 text-ellipsis opacity-70">
                    {user.email}
                  </p>
                </div>
                <div className="flex gap-1 pr-4">
                  <IconButton
                    severity="secondary"
                    onClick={() => onWantEdit?.(user)}
                  >
                    <Pencil />
                  </IconButton>
                  <IconButton
                    severity="danger"
                    onClick={() => onWantDelete?.(user)}
                  >
                    <Trash />
                  </IconButton>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Card>
  )
}
