import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../schemas/userSchema";

const defaultValues = { name: "", email: "", age: "", address: "" };

export const useUserForm = ({ selectedUser, onSave, onCancel }) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(userSchema),
        defaultValues,
    });

    useEffect(() => {
        if (selectedUser) {
            reset({
                name: selectedUser.name,
                email: selectedUser.email,
                age: selectedUser.age,
                address: selectedUser.address ?? "",
            });
        } else {
            reset(defaultValues);
        }
    }, [selectedUser, reset]);

    const onSubmit = handleSubmit(async (data) => {
        const succes = await onSave(data);
        if (succes) reset(defaultValues);
    });

    const handleCancel = () => {
        reset(defaultValues);
        onCancel();
    };

    return {
        register,
        errors,
        isSubmitting,
        onSubmit,
        handleCancel,
        isEditing: Boolean(selectedUser),
    };
};