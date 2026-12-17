import React from 'react'
import ContactsForm from './ContactsForm'

export default function Contacts() {
  return (
    <div id="contacts"className=" mt-[100px]">
        <div className="flex items-center justify-center">
            <span className="text-[40px] font-semibold uppercase lg:text-[48px]">Контакты</span>
        </div>
        <div className="bg-blue-500 rounded-xl flex flex-col mt-[60px] p-10 lg:flex-row">
        <div className="flex flex-col gap-6">
            <h2 className="text-white text-[24px] lg:text-[36px]">Остались вопросы?</h2>
            <span className="text-white text-[24px] lg:text-[36px]">Свяжитесь с нами по номеру телефона или заполните форму <br /></span>
            <span className="text-white text-[24px] lg:text-[36px]">+7 (902) 098-26-53</span>
        </div>
        <ContactsForm/>
        </div>
    </div>
  )
}
