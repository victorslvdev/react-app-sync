import { createFileRoute, useRouter } from '@tanstack/react-router'

import { Button } from '@/components/ui/button'
import { UsersListCard } from '@/components/users-list-card'
import { UsersListCardSkeleton } from '@/components/users-list-card/users-list-card-skeleton'
import { useDeleteUser } from '@/hooks/use-delete-user'
import { useUserList } from '@/hooks/use-users-list'

export const Route = createFileRoute('/usuarios/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { mutateAsync: deleteUser } = useDeleteUser()
  const { data, error, isLoading } = useUserList()
  const router = useRouter()

  const handleDelete = async (userId: string) => {
    await deleteUser({ id: userId })
  }

  const handleCreate = () => {
    router.navigate({ to: '/usuarios/criar-usuario' })
  }

  const handleEdit = (userId: string) => {
    router.navigate({ to: `/usuarios/${userId}/editar` })
  }

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-3xl font-bold">Usuários Cadastrados</h1>
      <Button className="self-end" onClick={handleCreate}>
        Criar Usuário
      </Button>
      {!data || error || isLoading ? (
        <UsersListCardSkeleton />
      ) : (
        <>
          <UsersListCard
            onWantDelete={(user) => handleDelete(user.id)}
            onWantEdit={(user) => handleEdit(user.id)}
            users={data ?? []}
          />
        </>
      )}
    </div>
  )
}
