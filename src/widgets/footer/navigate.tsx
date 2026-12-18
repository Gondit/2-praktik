
import { NavigateData } from "@/shared/data/navigate.data";
import Link from "next/link";

export const Navigate = () => {
    return(
        <menu className="flex items-center gap-5">
            {NavigateData.map((item, key) =>(
        <li key={key} className="">
            <Link href={item.url} className="text-xs uppercase text-white font-semibold transition-colors duration-200 hover:text-orange-400  lg:text-lg hidden md:block">{item.label}</Link>
        </li>
        
    ))}
        
        </menu>
    );
}