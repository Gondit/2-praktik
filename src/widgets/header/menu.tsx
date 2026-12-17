import { MenuData } from "@/shared/data/menu.data";
import Link from "next/link";

export const Menu = () => {
    return(
        <menu className="flex hidden lg:flex items-center gap-10">
            {MenuData.map((item, key) =>(
        <li key={key} className="">
            <Link href={item.url} className="text-md uppercase text-white font-semibold transition-colors duration-200 hover:text-orange-400">{item.label}</Link>
        </li>
        
    ))}
        
        </menu>
    );
}