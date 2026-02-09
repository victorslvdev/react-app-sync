import { useMutation, useQueryClient } from '@tanstack/react-query'

import { client } from '@/graphql/client'
import { DeleteUserInput, User } from '@/graphql/schema'
import { DeleteUserDocument } from '@/graphql/schema'

export const useDeleteUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (input: DeleteUserInput) => {
            await client.request(DeleteUserDocument, { input })
        },
        onMutate: async (variables) => {
            queryClient
                .getQueryCache()
                .getAll()
                .forEach((query) => {
                    const queryKey = query.queryKey
                    if (typeof queryKey[0] !== 'string') {
                        return
                    }

                    if (queryKey[0].startsWith('users')) {
                        queryClient.setQueryData(queryKey, (old: User[]) => {
                            if (!old) return old
                            return old.filter(
                                (u: User) => u.id !== variables.id
                            )
                        })
                    }

                    if (
                        queryKey[0] === 'user' &&
                        queryKey[1] === variables.id
                    ) {
                        queryClient.setQueryData(queryKey, () => undefined)
                    }
                })
        },
        onError: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            queryClient.invalidateQueries({ queryKey: ['user'] })
        },
    })
}
