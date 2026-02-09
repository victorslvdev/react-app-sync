import { useQuery } from '@tanstack/react-query'

import { client } from '@/graphql/client'
import {
    ListUsersDocument,
    ListUsersQuery,
    ListUsersQueryVariables,
    User,
} from '@/graphql/schema'

export const useUserList = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            await new Promise((resolve) => setTimeout(resolve, 3_000))

            const data = await client.request<
                ListUsersQuery,
                ListUsersQueryVariables
            >(ListUsersDocument, { limit: 100 })

            return (data.listUsers ?? []).filter((u) => Boolean(u)) as User[]
        },
    })
}
