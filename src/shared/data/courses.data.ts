import { CoursesProps } from "@/components/courses";

export const CoursesData: CoursesProps[] = [
    {
        image: "/Group 5.png",
        category: "Категория A",
        price1: 12000,
        price2: 900,
        description: "Свободное посещение",
        
    },
    {
        image: "/Group 6.png",
        category: "Категория B",
        price1: 20000,
        price2: 1000,
        description: "Онлайн и очное посещение",
        
    },
    {
        image: "/Group 7.png",
        category: "Категория C",
        price1: 17000,
        price2: 1500,
        description: "Только очное посещение",
        
    },
] as const;