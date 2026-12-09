export default function Users() {
  const { data: users, isPending, isError, error, refetch, isFetching } = useUsers();

  if (isPending) return <p role="status">Loading users…</p>;
  if (isError) return <p role="alert">Failed: {error.message} <Button onClick={refetch}>Retry</Button></p>;

  return (
    <>
      {isFetching && <small>Refreshing…</small>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => <li key={u.id}><UserCard user={u} /></li>)}
      </ul>
    </>
  );
}