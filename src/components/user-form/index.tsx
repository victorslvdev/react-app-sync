import { zodResolver } from '@hookform/resolvers/zod'
import { InputText } from 'primereact/inputtext'
import { useForm } from 'react-hook-form'
import z from 'zod'

import { Button } from '@/components/ui/button'

type UserFormProps = {
  mode: 'create' | 'edit'
  pending?: boolean
  disabled?: boolean
  onSubmit?: (data: FormSchema) => void
  defaultValues?: Partial<FormSchema>
}

const createSchema = z.object({
  name: z.string().min(1, 'O nome é obrigatório'),
  avatar: z.url('Não é uma URL válida'),
  email: z.email('E-mail inválido'),
})

export type FormSchema = z.infer<typeof createSchema>

export function UserForm({
  mode = 'create',
  pending,
  disabled,
  defaultValues,
  onSubmit,
}: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormSchema>({
    resolver: zodResolver(createSchema),
    mode: 'onChange',
    defaultValues,
  })

  const buttonLabel = mode === 'create' ? 'Criar' : 'Salvar'

  return (
    <form
      onSubmit={handleSubmit((data) => onSubmit?.(data))}
      className="space-y-4"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="username">Nome</label>
        <InputText
          invalid={!!errors.name}
          autoComplete="off"
          placeholder="Jhon Doe"
          {...register('name')}
          disabled={disabled}
        />
        <small className="p-error">{errors.name?.message}</small>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="avatar">Avatar</label>
        <InputText
          invalid={!!errors.avatar}
          autoComplete="off"
          placeholder="site.com/meu-avatar.png"
          {...register('avatar')}
          disabled={disabled}
        />
        <small className="p-error">{errors.avatar?.message}</small>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email">E-mail</label>
        <InputText
          id="email"
          invalid={!!errors.email}
          placeholder="usuario@email.com"
          autoComplete="off"
          {...register('email')}
          disabled={disabled}
        />
        <small className="p-error">{errors.email?.message}</small>
      </div>
      <Button
        disabled={!isValid || disabled}
        loading={pending}
        className="flex w-full justify-center"
        type="submit"
      >
        {buttonLabel}
      </Button>
    </form>
  )
}
