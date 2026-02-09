import { Skeleton } from 'primereact/skeleton'

export const UserFormSkeleton = () => {
  return (
    <div className="space-y-4">
      <div>
        <Skeleton className="mb-4 max-w-20" />
        <Skeleton height="3rem" className="mb-4" />
      </div>
      <div>
        <Skeleton className="mb-4 max-w-20" />
        <Skeleton height="3rem" className="mb-4" />
      </div>
      <div>
        <Skeleton className="mb-4 max-w-20" />
        <Skeleton height="3rem" className="mb-4" />
      </div>
      <Skeleton height="3rem" className="mb-4" />
    </div>
  )
}
