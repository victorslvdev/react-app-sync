import { useQuery } from '@tanstack/react-query'

import { client } from '@/graphql/client'
import {
    GetUserDocument,
    GetUserQuery,
    GetUserQueryVariables,
    User,
} from '@/graphql/schema'

export const useUser = ({ id }: { id: string }) => {
    return useQuery<User>({
        queryKey: ['user', id],
        queryFn: async () => {
            await new Promise((resolve) => setTimeout(resolve, 2_000))
            const data = await client.request<
                GetUserQuery,
                GetUserQueryVariables
            >(GetUserDocument, { id })
            if (!data.getUser) {
                throw new Error('Usuário não encontrado')
            }
            return data.getUser
        },
    })
}
