const UserList = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return <p className="text-center text-gray-500">Belum ada data user.</p>;
  }

  return (
    <ul className="space-y-3">
      {users.map((user) => (
        <li key={user.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center transition hover:scale-101">
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-500">
              {user.email} · {user.age} tahun
            </p>
            <p className="text-sm font-medium text-gray-500">
              {user.address || "-"}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(user)} 
              className="bg-yellow-400 font-medium cursor-pointer px-3 py-1 rounded hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(user.id)} 
              className="bg-red-500 text-white font-medium cursor-pointer px-3 py-1 rounded hover:bg-red-600"
            >
              Hapus
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UserList;
