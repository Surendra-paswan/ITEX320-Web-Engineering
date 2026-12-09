
import { useState } from 'react';
import { useCreateUser } from '../hooks/useCreateUser.js';

export default function AddUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const {
    mutate,
    isPending,
    isError,
    error,
    isSuccess,
  } = useCreateUser();

  function handleSubmit(e) {
    e.preventDefault();

    mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 max-w-md space-y-4 rounded-lg border p-5"
    >
      <h2 className="text-xl font-bold">
        Add New User
      </h2>

      <div>
        <label htmlFor="name" className="mb-1 block">
          Name
        </label>

        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          required
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block">
          Email
        </label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
          className="w-full rounded border p-2"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? 'Adding...' : 'Add User'}
      </button>

      {isError && (
        <p role="alert" className="text-red-600">
          Failed to add user: {error.message}
        </p>
      )}

      {isSuccess && (
        <p className="text-green-600">
          User added successfully!
        </p>
      )}
    </form>
  );
}
