import { useUserForm } from "../hooks/useUserForm";

const UserForm = ({ selectedUser, onSave, onCancel }) => {
    const { register, errors, isSubmitting, onSubmit, handleCancel, isEditing } = useUserForm({ selectedUser, onSave, onCancel });
    return (
      // kotak putih, padding, sudut membulat, bayangan, jarak antar-elemen
      <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        {/* judul berubah sesuai mode */}
        <h2 className="text-xl font-semibold">{isEditing ? "Edit User" : "Tambah User"}</h2>

        {/* Input Nama */}
        <div>
          <label className="block text-sm font-medium mb-1">Nama</label>
          <input
            {...register("name")} // hubungkan input ini ke field "name"
            placeholder="Masukkan nama"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/* tampilkan pesan error jika ada */}
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        {/* Input Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            {...register("email")}
            placeholder="contoh@email.com"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Input Umur */}
        <div>
          <label className="block text-sm font-medium mb-1">Umur</label>
          <input
            type="number"
            {...register("age")}
            placeholder="25"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
        </div>

        {/* Tombol */}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting} // nonaktif saat proses simpan agar tidak double submit
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium cursor-pointer hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Menyimpan..." : isEditing ? "Update" : "Simpan"}
          </button>

          {/* tombol Batal hanya muncul saat mode edit */}
          {isEditing && (
            <button
              type="button" // type="button" agar tidak ikut men-submit form
              onClick={handleCancel}
              className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
            >
              Batal
            </button>
          )}
        </div>
      </form>
    );
};

export default UserForm;