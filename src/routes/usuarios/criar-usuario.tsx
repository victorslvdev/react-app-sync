import { createFileRoute, useRouter } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { FormSchema, UserForm } from '@/components/user-form'
import { useCreateUser } from '@/hooks/use-create-user'

export const Route = createFileRoute('/usuarios/criar-usuario')({
  head: () => ({
    meta: [
      {
        title: 'Criar Usuário',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const { mutateAsync: createUser, isPending, isSuccess } = useCreateUser()

  const handleCreate = async (data: FormSchema) => {
    await createUser({
      id: crypto.randomUUID(),
      ...data,
    })
    router.navigate({ to: '/usuarios' })
  }

  return (
    <div className="space-y-10">
      <div className="flex gap-4">
        <IconButton
          severity="secondary"
          onClick={() => {
            router.navigate({ to: '/usuarios' })
          }}
        >
          <ArrowLeft />
        </IconButton>
        <h1 className="mb-4 text-3xl font-bold">Criar Usuário</h1>
      </div>
      <UserForm
        mode="create"
        disabled={isPending || isSuccess}
        pending={isPending}
        onSubmit={handleCreate}
      />
    </div>
  )
}
