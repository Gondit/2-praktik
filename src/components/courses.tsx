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
    <div id="" className=" bg-blue-400 p-6 items-center flex flex-col rounded-3xl mt-[60px] gap-6">
        <Image
        src={image}
        alt={category}
        width={215}
        height={215}
        />
        <div className="">
          <span className="text-white text-[32px]">{category}</span>
        </div>
        <div className="">
          <span className="text-white text-[24px]">Цена за теорию - <span className="text-orange-400">{price1}р.</span></span>
        </div>
        <div className="">
          <span className="text-white text-[24px]">Цена за практику - <span className="text-orange-400">{price2}р/ч.</span></span>
        </div>
        <div className="">
          <span className="text-white text-[24px]">{description}</span>
        </div>
    </div>
  )
}
