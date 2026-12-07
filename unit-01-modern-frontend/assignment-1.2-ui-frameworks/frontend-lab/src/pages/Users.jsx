const users = [
  { id: 1, name: 'Surendra', email: 'surendra@gmail.com' },
  { id: 2, name: 'Ram', email: 'ram@gmail.com' },
  { id: 3, name: 'Hari', email: 'hari@gmail.com' },
  { id: 4, name: 'Sita', email: 'sita@gmail.com' },
  { id: 5, name: 'Gita', email: 'gita@gmail.com' },
  { id: 6, name: 'Shyam', email: 'shyam@gmail.com' },
  
];

function UserCard({ user }) {
  return (
    <div className="rounded-lg border p-5 shadow-sm">
      <h2 className="text-xl font-bold">{user.name}</h2>
      <p className="text-gray-500">{user.email}</p>
    </div>
  );
}

export default function Users() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Users List</h1>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <li key={u.id}>
            <UserCard user={u} />
          </li>
        ))}
      </ul>
    </div>
  );
}