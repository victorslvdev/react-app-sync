import { createFileRoute, useRouter } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'

import { IconButton } from '@/components/ui/icon-button'
import { FormSchema, UserForm } from '@/components/user-form'
import { UserFormSkeleton } from '@/components/user-form/user-form-skeleton'
import { useUpdateUser } from '@/hooks/use-update-user'
import { useUser } from '@/hooks/use-user'

export const Route = createFileRoute('/usuarios/$userId/editar')({
  head: (ctx) => ({
    meta: [
      {
        title: `Editar Usuário - ${ctx.params.userId}`,
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const params = Route.useParams()
  const { data, error } = useUser({ id: params.userId })
  const { mutateAsync: updateUser, isPending } = useUpdateUser()

  useEffect(() => {
    if (!error) return
    router.navigate({ to: '/usuarios' })
  }, [error])

  const handleUpdate = async (data: FormSchema) => {
    await updateUser({
      id: params.userId,
      ...data,
    })
  }

  return (
    <div className="space-y-10">
      <div className="bg-re flex flex-col gap-1">
        <div className="flex gap-4">
          <IconButton
            severity="secondary"
            onClick={() => {
              router.navigate({ to: '/usuarios' })
            }}
          >
            <ArrowLeft />
          </IconButton>
          <h1 className="mb-4 text-3xl font-bold">Editar Usuário</h1>
        </div>
        <p className="text-sm text-gray-300">{params.userId}</p>
      </div>
      {!data && <UserFormSkeleton />}
      {data && (
        <UserForm
          mode="edit"
          defaultValues={data}
          onSubmit={handleUpdate}
          disabled={isPending}
          pending={isPending}
        />
      )}
    </div>
  )
}
