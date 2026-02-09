import { useMutation, useQueryClient } from '@tanstack/react-query'

import { client } from '@/graphql/client'
import type { CreateUserInput } from '@/graphql/schema'
import { CreateUserDocument } from '@/graphql/schema'

export const useCreateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (input: CreateUserInput) => {
            await client.request(CreateUserDocument, { input })
        },
        onMutate: async (variables) => {
            queryClient
                .getQueryCache()
                .getAll()
                .forEach((query) => {
                    const queryKey = query.queryKey
                    if (
                        typeof queryKey[0] === 'string' &&
                        (queryKey[0].startsWith('users') ||
                            (queryKey[0] === 'user' &&
                                queryKey[1] === variables.id))
                    ) {
                        queryClient.setQueryData(queryKey, (old: any) => {
                            if (!old) return old
                            return [...old, variables]
                        })
                    }
                })
        },
        onError: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}
