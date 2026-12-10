import { Button } from "@/components/ui/button";

const HeroMakin = () => {
    return (
        <div>
            <div className="lg:h-[688px] bg-primary-99 w-full flex justify-center">
                <div className='w-[90%] flex lg:flex-row flex-col'>
                    <div className="lg:w-[50%] w-full flex lg:justify-start justify-center">
                        <div className="w-full flex flex-col lg:justify-center items-center lg:items-start gap-4 ">
                            <h2 className="sm:text-[36px] text-[23px] mt-5 lg:-mt-25 text-[#223348] text-center lg:text-right ">
                                ساختن آینده شغلی با دوره‌های<br />
                                پروژه محور <span className="text-complementary-30"> مــکیــن</span>
                            </h2>
                            <div className="flex gap-2">
                                <Button className="bg-primary-30 w-[150px] sm:w-[200px] h-12 rounded-xl text-on-error-40">مشاهده دوره‌ها</Button>
                                <Button className="border-primary-30 border w-[150px] sm:w-[200px] h-12 rounded-xl text-primary-30">دریافت مشاوره</Button>
                            </div>
                        </div>
                    </div>
                    <div className=' absolute top-[308px] left-[746px] w-[123.54px] h-[120.53px]'>
                        <img src='/images/Elements.png' alt="Element" className=' trnsform-[rotate(67.46deg)] xl:flex hidden ' />
                    </div>
                    <div className="lg:w-[50%] w-full relative justify-center items-center h-[500px] hidden lg:flex">
                        <div>
                            <div className='bg-primary-30 xl:w-[407.62px] w-[307px] xl:h-[407.62px] h-[307px] absolute left-[158px] top-[100px] rounded-[40px] rotate-[-135deg] z-1'></div>
                            <div className='border border-complementary-60 xl:w-[407.62px] w-[307px] xl:h-[407.62px] h-[307px] absolute left-[68px] top-[100px] rounded-[40px] rotate-[-135deg] z-2'></div>
                            <img src='/images/happy_man_with_backpack_headphones.png' alt="happy_man_with_backpack_headphones" className='absolute left-[108px] top-[30px] xl:w-[470px] w-[370px] xl:h-[522px] h-[422px] z-3' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroMakin;