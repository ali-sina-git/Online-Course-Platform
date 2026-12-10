import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { RiTelegram2Line } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa";

const AskedQuestions = () => {
    return (
        <div className='w-full mt-[50px] justify-center items-center flex flex-col'>
            <div className="w-[90%] mb-10">
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                    سوالات متدوال
                </h2>
            </div>
            <div className="w-[90%] flex justify-between flex-col lg:flex-row gap-5 lg:gap-0 ">
                <div className="w-full lg:w-[49%] rounded-2xl bg-white shadow-md flex justify-center items-center">
                    <Accordion type="single" collapsible className="w-[90%]">
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-right">آیا برای شرکت در این دوره نیاز به پیش‌زمینه طراحی دارم؟</AccordionTrigger>
                            <AccordionContent className="text-right">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="text-right">این دوره با چه نرم‌افزارهایی آموزش داده می‌شود؟</AccordionTrigger>
                            <AccordionContent className="text-right">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="text-right">پس از پایان دوره چه مهارت‌هایی به دست می‌آورم؟</AccordionTrigger>
                            <AccordionContent className="text-right">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                            <AccordionTrigger className="text-right">آیا گواهینامه پایان دوره ارائه می‌شود؟</AccordionTrigger>
                            <AccordionContent className="text-right">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-5">
                            <AccordionTrigger className="text-right">آیا امکان پشتیبانی و رفع اشکال وجود دارد؟</AccordionTrigger>
                            <AccordionContent className="text-right">
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
                <div className="w-full lg:w-[49%] h-[440px] sm:h-[276px] rounded-2xl bg-white shadow-md flex justify-center items-center">
                    <div className="w-[95%] flex gap-3 flex-col sm:flex-row">
                        <div className="flex flex-col justify-between gap-5 sm:gap-0">
                            <p className="text-complementary-60 text-lg">پشتیبانی سریع و همیشگی مکین</p>
                            <p className="text-sm">«تیم پشتیبانی مکین همیشه همراه شماست. در هر مرحله از یادگیری می‌توانید روی ما حساب کنید؛ از راهنمایی برای انتخاب دوره‌ها تا پاسخ به سوالات فنی.»</p>
                            <div className='w-full flex justify-between'>
                                <div className="bg-primary-30 w-10 h-10 flex justify-center items-center rounded-2xl text-white ">
                                    <RiTelegram2Line className='w-4 h-4' />
                                </div>
                                <div className="bg-primary-30 w-10 h-10 flex justify-center items-center rounded-2xl text-white ">
                                    <FaInstagram className='w-4 h-4' />
                                </div>
                                <div className="bg-primary-30 w-10 h-10 flex justify-center items-center rounded-2xl text-white ">
                                    <FaWhatsapp className='w-4 h-4' />
                                </div>
                                <div className="bg-primary-30 w-10 h-10 flex justify-center items-center rounded-2xl text-white ">
                                    <FaRegEnvelope className='w-4 h-4' />
                                </div>
                            </div>
                        </div>
                        <img src="/images/rubaitul_azad.png" alt="" className="rounded-lg h-[244px] w-[244px] self-center " />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AskedQuestions;