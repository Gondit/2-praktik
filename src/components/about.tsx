import { Container } from "./container"

export function About() {
  return (
    <div id="about" className="">
      <div className="flex items-center justify-center mt-[100]">
              <h2 className="uppercase text-[40px] font-semibold lg:text-[48px]">О нас</h2>
            </div>
        <div className="mt-[60px]">
            <Container className="bg-gradient-to-b from-blue-500 to-sky-400  px-20 py-10 text-center rounded-3xl">
                <span className="text-[20px] text-white lg:text-[32px]">Наша автошкола помогает получить права каждому человеку. К каждому курсанту у нас собственный подход который обеспечивает успешную сдачу экзамена в ГАИ.</span>
            </Container>
            
        </div>
    </div>
  )
}