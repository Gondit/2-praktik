import { z } from "zod";

export const registrationSchema = z.object({
    phoneNumber: z.string().regex(/^\+?[\d\s-()]+$/, "Введите корректный номер телефона"),
     
    name: z
     .string()
     .min(2,{ message: "Имя должно содержать минимум 2 символа"})
    .max(50,{ message: "Имя не может быть длинее 50 символов"}),
})
export type RegistrationData = z.infer<typeof registrationSchema>;