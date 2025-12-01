import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { formSchema } from "../validation/formSchema.ts";
import type { FormSchemaType } from "../validation/formSchema.ts";
import "./Form.css";

export default function Form() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<FormSchemaType>({
        resolver: yupResolver(formSchema)
    });

    const onSubmit = async (data: FormSchemaType) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Данные формы:", data);
        alert("Форма успешно отправлена!");
    };

    return (
        <form className="form-container" onSubmit={handleSubmit(onSubmit)}>

            <div className="form-field">
                <label>Имя:</label>
                <input
                    {...register("name")}
                    className={errors.name ? "has-error" : ""}
                    placeholder="Введите имя"
                />
                {errors.name && <p className="error">{errors.name.message}</p>}
            </div>

            <div className="form-field">
                <label>Email:</label>
                <input
                    {...register("email")}
                    className={errors.email ? "has-error" : ""}
                    placeholder="example@mail.com"
                />
                {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            <div className="form-field">
                <label>Пароль:</label>
                <input
                    type="password"
                    {...register("password")}
                    className={errors.password ? "has-error" : ""}
                    placeholder="Минимум 6 символов"
                />
                {errors.password && <p className="error">{errors.password.message}</p>}
            </div>

            <button
                className="btn"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Отправка..." : "Отправить"}
            </button>
        </form>
    );
}
