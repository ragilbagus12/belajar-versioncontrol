import { z } from "zod";

export const userSchema = z.object({
    name: z
        .string()
        .min(3, "Nama minimal 3 karakter"),

    email: z.email("Email tidak valid atau wajib diisi"),

    age: z
        .coerce.number()
        .min(1, "Umur wajib diisi")
        .max(100, "Umur tidak valid"),
    
    address: z
        .string()
        .trim()
        .min(5, "Alamat minimal 5 Karakter")
        .max(200, "Alamat maksimal 200 karakter")
});