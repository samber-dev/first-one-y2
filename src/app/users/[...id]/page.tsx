export default async function UsersDetailPage(
    {params}: {params: Promise<{id: number}>}
) {
    const {id} = await params;
  return (
    <div>Users ID, base on your route typing, but make sure you type number only: {id}</div>
  )
}