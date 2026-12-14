import { useUsers } from "./hooks/useUsers"; 
import UserForm from "./components/UserForm"; 
import UserList from "./components/UserList";

function App() {
  const { users, loading, error, selectedUser, saveUser,deletedUser, selectUser, cancelEdit } = useUsers();

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">CRUD User</h1>

        <UserForm selectedUser={selectedUser} onSave={saveUser} onCancel={cancelEdit} />

        {error && <p className="bg-red-100 text-red-700 p-3 rounded">{error}</p>}

        {loading ? <p className="text-center text-gray-500">Loading...</p> : <UserList users={users} onEdit={selectUser} onDelete={deletedUser} />}
      </div>
    </div>
  );
}

export default App;
