import { useState, useEffect } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../services/apiService";

export const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getUsers();
            setUsers(data);
        } catch {
            setError("Gagal mengambil data")
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchUsers();
    }, []);

    const saveUser = async (data) => {
        setError(null);
        try  {
            if (selectedUser) {
                const updated = await updateUser(selectedUser.id, data);
                setUsers((prev) => 
                    prev.map((u) => (u.id === updated.id ? updated : u))
                );
                setSelectedUser(null);
            } else {
                const newUser = await createUser(data);
                setUsers((prev) => [...prev, newUser]);
            }
            return true;
        } catch {
            setError("Gagal menyimpan data user");
            return false;
        }
    };

    const deletedUser = async (id) => {
        if (!window.confirm("Yakin ingin menghapus user ini?")) return;
        setError(null);
        try {
            await deleteUser(id);
            setUsers((prev) => prev.filter((u) => u.id !== id));
            if (selectedUser?.id === id) setSelectedUser(null);
        } catch {
            setError("Gagal menghapus data.")
        }
    };

    const selectUser = (user) => setSelectedUser(user);
    const cancelEdit = () => setSelectedUser(null);

    return { users, loading, error, selectedUser, saveUser, deletedUser, selectUser, cancelEdit }
}