import { GoClock } from "react-icons/go";
import { CiMicrophoneOn } from "react-icons/ci";
import { RxUpdate } from "react-icons/rx";
import { CiCircleCheck } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { HiOutlineBookOpen } from "react-icons/hi2";
import { IoIosArrowDown } from "react-icons/io";

const ArticleToppic = () => {
    return (
        <div className="w-[90%] flex justify-between mt-10 lg:flex-row flex-col lg:gap-0 md:gap-10 gap-20">
            <div className="w-full lg:w-[49%] h-[392px] flex flex-col justify-between lg:gap-0 gap-5">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                    هوش مصنوعی چگونه آینده کسب‌وکارها را متحول می‌کند؟
                </h2>
                <div className="w-full h-12 bg-complementary-99 shadow-lg rounded-2xl flex justify-center items-center ">
                    <div className="w-[95%] h-12 text-[11px] md:text-[13px] flex justify-between">
                        <p className="flex gap-2 items-center">
                            <GoClock className="h-4 w-4 md:h-6 md:w-6" />
                            مدت زمان
                        </p>
                        <p className="flex gap-2 items-center">
                            <CiMicrophoneOn className="h-4 w-4 md:h-6 md:w-6" />
                            نویسنده
                        </p>
                        <p className="flex gap-2 items-center">
                            <RxUpdate className="h-4 w-4 md:h-6 md:w-6" />
                            آخرین به‌روزرسانی
                        </p>
                    </div>
                </div>
                <p>
                    «در این مقاله با جدیدترین مفاهیم و تکنیک‌های برنامه‌نویسی آشنا می‌شوید؛ دانشی که می‌تواند به شما کمک کند کدهای بهینه‌تر و حرفه‌ای‌تری بنویسید.»
                </p>
                <div className="w-full md:h-12 flex justify-between items-center text-[13px] flex-col md:flex-row gap-1">
                    <div className="w-full md:w-[30%] h-12 bg-primary-99 rounded-2xl shadow-lg flex items-center justify-center">
                        <p className="flex gap-2 items-center h-12 ">
                            <CiCircleCheck className="w-[18px] h-[18px] " />
                            تجربه‌های واقعی تیم‌ها
                        </p>
                    </div>
                    <div className="w-full md:w-[32%] h-12 bg-primary-99 rounded-2xl shadow-lg flex items-center justify-center ">
                        <p className="flex gap-2 items-center h-12">
                            <CiCircleCheck className="w-[18px] h-[18px] " />
                            کاربرد در پروژه‌های واقعی
                        </p>
                    </div>
                    <div className="w-full md:w-[35%] h-12 bg-primary-99 rounded-2xl shadow-lg flex items-center justify-center md:mb- ">
                        <p className="flex gap-2 items-center h-12">
                            <CiCircleCheck className="w-[18px] h-[18px] " />
                            فرصت‌های همکاری و شبکه‌سازی
                        </p>
                    </div>
                </div>
                <Button className="flex gap-2 items-center h-10 w-full bg-primary-30 text-white ">
                    <HiOutlineBookOpen />
                    مطالعه مقاله
                    <IoIosArrowDown />
                </Button>
            </div>
            <div className="w-full lg:w-[49%]  h-[200px] sm:h-[350px] md:h-[370px] lg:h-[392px] ">
                <img src="/images/ai_hand.png" alt="" className="rounded-2xl shadow-2xl w-full h-[200px] sm:h-[350px] md:h-[370px] lg:h-[392px] " />
            </div>
        </div>
    )
}

export default ArticleToppic;