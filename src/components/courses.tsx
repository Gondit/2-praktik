import React from 'react'
import Image from "next/image";
import { CoursesData } from "@/shared/data/courses.data";

export interface CoursesProps{
  image: string;
    category: string;
    price1?: number;
    price2?: number;
    description?: string;

}

export const Courses: React.FC<CoursesProps> = ({image,category, price1, price2, description, }) => {
  return (
    <div id="" className=" bg-blue-500 p-6 items-center flex flex-col rounded-3xl mt-[60px] gap-6">
        <Image
        src={image}
        alt={category}
        width={95}
        height={95}
        className=" md:w-[140px] md:h-[140px] lg:w-[180px] lg:h-[180px]"
        />
        <div className="">
          <span className="text-white text-[24px] lg:text-[32px]">{category}</span>
        </div>
        <div className="">
          <span className="text-white text-[16px] md:text-[20px] lg:text-[24px]">Цена за теорию - <span className="text-orange-400 rounded-md bg-white p-1 font-semibold">{price1}р.</span></span>
        </div>
        <div className="">
          <span className="text-white text-[16px] md:text-[20px] lg:text-[24px]">Цена за практику - <span className="text-orange-400 rounded-md bg-white p-1 font-semibold">{price2}р/ч.</span></span>
        </div>
        <div className="text-center">
          <span className="text-white  text-[16px] md:text-[20px] lg:text-[24px]">{description}</span>
        </div>
    </div>
  )
}
