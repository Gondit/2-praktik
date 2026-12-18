import { Container } from "@/components/container";
import React from "react";
import { Logo } from "./logo";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

interface HeaderProps{
  className?: string;
  children: React.ReactNode;
}


export function Header({className, children}: HeaderProps) {
  return (
    <header className={"py-5 w-full bg-blue-500 relative z-50" + className}>
      <Container className="flex items-center justify-between gap-2 text-[15px]">
        <Logo/>
        {children}
        <Link href="#contacts" className=" ml-1 bg-orange-400 text-white uppercase px-7 py-3 rounded-xl text-md duration-200 transition-colors hover:bg-gray-200 hover:text-orange-400 font-semibold text-center lg:px-11">Звонок
        </Link>
        <MobileMenu />
      </Container>
      
    </header>
    
  );
}