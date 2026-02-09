import { useMutation, useQueryClient } from '@tanstack/react-query'

import { client } from '@/graphql/client'
import { UpdateUserDocument, UpdateUserInput, User } from '@/graphql/schema'

export const useUpdateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (input: UpdateUserInput) => {
            await client.request(UpdateUserDocument, { input })
        },
        onMutate: async (variables) => {
            queryClient
                .getQueryCache()
                .getAll()
                .forEach((query) => {
                    const queryKey = query.queryKey
                    if (
                        typeof queryKey[0] === 'string' &&
                        queryKey[0].startsWith('users')
                    ) {
                        queryClient.setQueryData(queryKey, (old: User[]) => {
                            if (!old) return old
                            return old.map((u: any) =>
                                u.id === variables.id
                                    ? { ...u, ...variables }
                                    : u
                            )
                        })
                    }

                    if (
                        typeof queryKey[0] === 'string' &&
                        queryKey[0] === 'user' &&
                        queryKey[1] === variables.id
                    ) {
                        queryClient.setQueryData(queryKey, (old: User) => {
                            if (!old) return old
                            return { ...old, ...variables }
                        })
                    }
                })
        },
        onError: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}
