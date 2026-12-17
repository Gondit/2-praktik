import React from 'react'

export default function Record() {
  return (
    <div id="record" className="bg-blue-500 rounded-xl px-3 pt-7 h-full w-auto">
        <div className="text-center">
        <h2 className="text-white uppercase text-[24px] md:text-[32px] font-semibold ">Расписание</h2>
        </div>
        <div className="flex flex-col text-center">
        <span className="text-[20px] md:text-[24px] text-white">
            Занятия с 18 до 20.
        </span>
        <span className="text-[20px] md:text-[24px] text-white">
            Дни: Понедельник, среда, пятница.
        </span>
        </div>
    </div>
  )
}
