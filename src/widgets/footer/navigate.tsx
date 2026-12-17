
import { NavigateData } from "@/shared/data/navigate.data";
import Link from "next/link";

export const Navigate = () => {
    return(
        <menu className="grid grid-cols-2 items-center gap-5 lg:flex">
            {NavigateData.map((item, key) =>(
        <li key={key} className="">
            <Link href={item.url} className="text-sm uppercase text-white font-semibold transition-colors duration-200 hover:text-orange-400 lg:text-lg">{item.label}</Link>
        </li>
        
    ))}
        
        </menu>
    );
}