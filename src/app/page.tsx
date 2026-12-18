import Image from "next/image";
import { Hero } from "../components/hero";
import { About } from "@/components/about";
import { Courses } from "@/components/courses";
import { Container } from "@/components/container";
import { CoursesData } from "@/shared/data/courses.data";
import RegistrationForm from "@/components/RegistrationForm";
import Record from "@/components/record";
import News from "@/components/news";
import { Reviews } from "@/components/reviews";
import Contacts from "@/components/contacts";

export default function Home() {
  return (
    <>
    <div className="">
      <Hero/>
      </div>

    <div id="" className="">
      
      <About/>
    </div>
    
    <Container className="w-full">
      <div id="courses" className="mt-[100px]">
        <div className="flex justify-center items-center">
            <h2 className=" text-[36px] uppercase font-semibold lg:text-[48px]">Курсы и цены</h2>
               
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
       {CoursesData.map((item, key) => (
          <Courses key={key}
          image={item.image}
          category={item.category} 
          price1={item.price1} 
          price2={item.price2}
          description={item.description}
          />
          
        ))}
      </div>
    </Container>
    <div id="record" className="mt-[100px]">
        <div className="flex items-center justify-center">
          <span className="text-[36px] uppercase font-semibold lg:text-[48px]">Запись</span>
        </div>
        <Container className="flex-col flex gap-5 mt-[60px] lg:flex-row">
          <div className="">
            <Record/>
          </div>
        <div className="bg-blue-500 rounded-xl mx-auto w-full">
          <div className="">
            <RegistrationForm/>
          </div>
        </div>
        </Container>
    </div>
    <div className="">
      <News/>
    </div>
    <div className="">
      <Reviews/>
    </div>
    <Container className="">
        <Contacts/>
    </Container>
    </>
  );
}
