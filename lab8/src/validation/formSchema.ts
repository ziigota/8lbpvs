import * as yup from "yup";

export const formSchema = yup.object({
    name: yup
        .string()
        .required("Имя обязательно")
        .min(2, "Минимум 2 символа"),

    email: yup
        .string()
        .required("Email обязателен")
        .email("Некорректный email"),

    password: yup
        .string()
        .required("Пароль обязателен")
        .min(6, "Минимум 6 символов"),
});

export type FormSchemaType = yup.InferType<typeof formSchema>;
