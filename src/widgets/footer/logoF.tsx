import Link from "next/link";
import Image from "next/image";

interface LogoProps {
    url?:string;
}

export function LogoF({ url = "/" }: LogoProps){
    return (
        <div className="mr-10">
            <Link href={String(url)} className="">
            <Image src="./vector.png" width={250} height={80} alt="картинка автора"/>
            </Link>
            </div>
    )
}