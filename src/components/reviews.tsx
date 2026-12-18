import { ReviewsData } from '@/shared/data/reviews.data';
import React from 'react'
import { Container } from './container';
export interface ReviewsProps {
    name?: string;
    description?: string;
}

export const Reviews: React.FC<ReviewsProps> = ({ name, description }) => {
  return (
    <div id="reviews" className="mt-[100px]">
        <div className="items-center flex justify-center">
            <h2 className="text-[36px] font-semibold uppercase lg:text-[48px]">Отзывы</h2>
        </div>
        <section className="mt-[60px]">
            <Container className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
                {ReviewsData.map((item, key) => (
                <div key={key} className="flex flex-col h-auto bg-blue-500 rounded-3xl p-4">
                    {item.name && (
                        <p className="text-white text-lg font-medium mb-2.5">
                            {item.name}
                        </p>
                    )}
                    <div className="flex-1 bg-gray-300 rounded-xl p-3 h-full">
                        {item.description && (
                            <p className="text-md text-black">{item.description}</p>
                        )}
                    </div>
                </div>
                ))}
                <div className="flex flex-col bg-blue-500 rounded-3xl h-fit px-4 py-3 col-span-1 row-span-2">
                    <h2 className="text-white text-xl font-semibold text-center mb-4">Оставить отзыв</h2>
                    <input type="text" placeholder="Введите имя" className="w-full border-none rounded-xl px-4 py-3 text-sm mb-3 bg-gray-100" />
                    <input type="text" placeholder="Введите отзыв" className="w-full border-none rounded-xl px-4 pt-2 pb-10 text-sm mb-3 bg-gray-100" />
                    <button className="bg-orange-400 text-white rounded-xl px-6 py-2 text-md w-full hover:bg-gray-200 hover:text-orange-400 transition-colors duration-200">
                        Отправить
                    </button>
                </div>
            </Container>
        </section>
    </div>
  )
}
