import { Container } from "@/components/container";
import React from "react";
import { LogoF } from "./logoF";
import Link from "next/link";
import Image from "next/image";

interface HeaderProps{
  className?: string;
  children: React.ReactNode;
}


export function Footer({className, children}: HeaderProps) {
  return (
    <footer className={"py-5 w-full bg-blue-500 " + className}>
      <Container className="flex items-center justify-between gap-4">
        <LogoF/>
        {children}
      </Container>
      <Container className="flex flex-col">
        <div className="flex gap-4 mt-5">
            <Link href="https://vk.ru/r_tytntam">
            <Image src="/Rectangle 301.png" width={50} height={50} alt="Image11"/>
            </Link>
            <Link href="https://telegram.org/rtvoyrotebal">
            <Image src="/Rectangle 302.png" width={50} height={50} alt="Image12"/>
            </Link>
            
        </div>
        <div className="flex mt-3 gap-4 justify-between">
            <span className="text-white text-[16px]">Все права защищены</span>
            
            <span className="text-white text-[16px]">Политика конфиденциальности</span>
        
        </div>
        
      </Container>
    </footer>
    
  );
}