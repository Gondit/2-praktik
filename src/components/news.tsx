"use client";
import Image from 'next/image'
import React, { useState } from 'react'
import { Container } from './container'


import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  { id: 1, src: "./Rectangle 280.png", text: "Новый полигон" },
  { id: 2, src: "./123.jpg", text: "Новый вид обучения" },
  { id: 3, src: "./3.jpg", text: "Новый автопарк" },
];

export default function News() {
    const swiperRef = useRef<SwiperType | null>(null);
    const [current, setCurrent] = useState(0);
    return  (
    <div id="news" className="mt-[100px]">
        <div className="flex justify-center items-center">
            <h2 className="uppercase text-[48px]  font-semibold">Новости</h2>
            
        </div>
        <Container className="mt-[60px]">
      <div className="flex flex-col gap-4 items-stretch lg:flex-row">

        {/* слайдер */}
        <div className="relative flex-1 min-w-0">
          <Swiper
            modules={[Navigation]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setCurrent(swiper.realIndex)}  // ← realIndex, не activeIndex
            loop
            slidesPerView={1}
            spaceBetween={0}
            className="rounded-2xl overflow-hidden"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative">
                  <Image
                    src={slide.src}
                    alt="image"
                    width={935}
                    height={600}
                    className="w-full h-[340px] object-cover"
                  />
                  <div className="bg-blue-400 absolute right-20 bottom-6 py-5 px-7 rounded-xl">
                    <span className="text-white text-[20px] text-center block leading-snug whitespace-pre-line">
                      {slide.text}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* стрелки */}
          <button
            aria-label="Назад"
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10
                       w-10 h-10 rounded-full bg-blue-400 text-white
                       flex items-center justify-center text-xl"
          >
            ←
          </button>
          <button
            aria-label="Вперёд"
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-8
                       w-10 h-10 rounded-full bg-blue-400 text-white
                       flex items-center justify-center text-xl"
          >
            →
          </button>

          {/* точки под слайдером, как на макете */}
          <div className="flex justify-center gap-2.5 mt-4">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Слайд ${i + 1}`}
                onClick={() => swiperRef.current?.slideToLoop(i)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  i === current ? "bg-[#ff6a2b]" : "bg-[#808080]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* блок «АКЦИИ» справа */}
        <aside className="w-auto shrink-0 bg-[#3b82f6] text-white rounded-2xl p-6 flex flex-col text-center gap-5">
          <h3 className="text-[30px] font-semibold tracking-wide uppercase mb-3 ">
            Акции
          </h3>
          <p className="text-[24px] leading-snug ">
            Приведи друга и получи скидку на обучение 10% <br />
            Каждому 5 клиенту скидка в 15%<br />
            По выходным скидка 5% <br />
            По студенческому билету скидка 20% <br />
          </p>
          
        </aside>
      </div>
    </Container>
</div>
  )
}
