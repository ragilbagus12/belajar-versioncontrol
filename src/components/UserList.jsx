// props: users (data), onEdit & onDelete (fungsi dari hook)
const UserList = ({ users, onEdit, onDelete }) => {
  // jika data kosong, tampilkan pesan
  if (users.length === 0) {
    return <p className="text-center text-gray-500">Belum ada data user.</p>;
  }

  return (
    <ul className="space-y-3">
      {users.map((user) => (
        // key wajib ada di list React agar React bisa melacak setiap item
        <li key={user.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center transition hover:scale-101">
          {/* informasi user */}
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-500">
              {user.email} · {user.age} tahun
            </p>
          </div>

          {/* tombol aksi */}
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(user)} // kirim seluruh data user ke mode edit
              className="bg-yellow-400 font-medium cursor-pointer px-3 py-1 rounded hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(user.id)} // kirim id user untuk dihapus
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
