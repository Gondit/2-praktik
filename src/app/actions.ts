"use server";

import { registrationSchema } from "@/lib/schemas";

type ActionState = {
    success: boolean;
    message: string;
    errors?: Record<string,string[]>
};

export async function registerUser(
    prevState: ActionState,
    formData: FormData,
): Promise<ActionState> {
    const rawData = {
        phoneNumber: formData.get("phoneNumber") as string,
        name: formData.get("name") as string,
    };
    const result = registrationSchema.safeParse(rawData);

    if (!result.success) {
        const formattedErrors = result.error.flatten().fieldErrors;
        return{
            success: false,
            message: "Пожалуйста, исправьте ошибки в форме",
            errors: formattedErrors, 
        };
    }
    const validData =result.data;
    console.log("Данные успешно сохранены на сервер", validData)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return{
        success: true,
        message: `Мы с вами свяжемся, ${validData.name}!`,
    };
}