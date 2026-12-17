import React from 'react'
import Image from 'next/image'
import { Container } from './container'
export function Hero() {
  return (
    <div id="hero">
        <div className="relative ">
        <Image src="./rectangle 265.png" width={1920} height={560} alt="картинка автора2" className=""/>
        <Container className="flex justify-end h-full">
        <div className="absolute bottom-[7%] right-[4%] bg-blue-400 p-4 w-[105px] aspect-square rounded-full max-w-[215px] text-center flex items-center lg:w-[215px] bottom-[15%] right-[10%] md:w-[140px] ">
            <span className=" text-white flex items-center justify-center text-[10px] font-semibold md:text-lg lg:text-2xl">Обучение категориям A,B,C</span>
        </div>
        </Container>
        </div>
    </div>
  )
}
