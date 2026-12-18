"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { registerUser } from "@/app/actions";
import { formatPhone } from "./ContactsForm";

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending} className="w-full bg-orange-400 text-white py-2 px-4 rounded-md hover:text-orange-400 hover:bg-gray-300 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors">
            {pending ? "Отправка..." : "Отправить"}
        </button>
    );
}

export default function RegistrationForm(){
    const initialState = { success: false, message: "", errors: {} };
    const [state, action] = useActionState(registerUser, initialState);
    const [phone, setPhone] = useState('');
    return(
        <form action={action}
        className="max-w-lg mx-auto p-6 bg-blue-500 rounded-lg space-y-2">
        <h2 className="text-[20px] font-semibold text-center text-white uppercase">Онлайн регистрация</h2>

        {state.message &&(
            <div className={`p-3 rounded-md text-sm ${state.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {state.message}
            </div>
        )}
        <div className="">
            <label htmlFor="phoneNumber"
            className="block text-sm font-medium text-white opacity-[0.55]"
            >
                Номер телефона
            </label>
            <input
            required
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            inputMode="tel"
            placeholder="+7 (___) ___-__-__"
            className="mt-1 bg-gray-100 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {state.errors?.phoneNumber && (
                <p className="text-red-500 text-xs mt-1">{state.errors.phoneNumber[0]}</p>
            )}
            </div>
            <div>
            <label htmlFor="name"
            className="block text-sm font-medium text-white opacity-[0.55]"
            >
            Имя
            </label>
            <input required type="text"
            id="name"
            name="name"
            className="mt-1 block bg-gray-100 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {state.errors?.name && (
                <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
            )}
            </div>
            <SubmitButton/>
            <div className="">
                <p className="text-[10px] text-white opacity-[0.55] md:text-[14px]">Нажимая на кнопку, вы соглашаетесь на обработку персональных данных</p>
            </div>
        </form>
    );
}