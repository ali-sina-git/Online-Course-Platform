import { LiaSaveSolid } from "react-icons/lia";
import { RxUpdate } from "react-icons/rx";
import { AiOutlineUser } from "react-icons/ai";
import { CiStar } from "react-icons/ci";
import { Button } from "@/components/ui/button";

const DetailSection = () => {
    return (
        <div className="w-[90%] mt-10 flex justify-between lg:flex-row flex-col gap-6 lg:gap-0">
            <div className="w-full lg:w-[43%] h-[445px] sm:h-[432px] flex flex-col justify-between">
                <div className="">
                    <h2 className='flex gap-4 h-12 text-base sm:text-[18px] font-semibold items-center'>
                        <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                        طراحی رابط کاربری حرفه‌ای با Figma
                    </h2>
                </div>
                <div className="w-full flex flex-col gap-6">
                    <div className="h-12 w-full bg-complementary-99 shadow-md rounded-lg flex justify-center items-center ">
                        <div className="w-[94%] flex justify-between items-center ">
                            <p className="flex gap-2 items-center">
                                <AiOutlineUser />
                                مریم میرزایی
                            </p>
                            <p className="flex gap-2 items-center">
                                <RxUpdate />
                                1404/04/18
                            </p>
                            <Button className="bg-0"><LiaSaveSolid /></Button>
                        </div>
                    </div>
                    <div className="text-neutral-40 text-sm">
                        در این دوره یاد می‌گیرید چگونه از یک ایده خام به یک رابط کاربری حرفه‌ای، کاربرپسند و قابل اجرا برسید. از اصول پایه طراحی رابط کاربری گرفته تا کار با ابزارهای پیشرفته Figma مانند طراحی کامپوننت‌ها، سیستم‌های طراحی تمام مراحل به‌صورت پروژه‌محور آموزش داده می‌شود.
                    </div>
                    <div className="bg-primary-99 shadow-md h-[98px] w-full rounded-lg flex justify-center items-center ">
                        <div className="w-[94%] flex justify-between items-center text-center ">
                            <div className="flex flex-col text-sm gap-2">
                                <p className="text-neutral-10">سطح</p>
                                <p className="text-neutral-40">مبتدی</p>
                            </div>
                            <div className="flex flex-col text-sm gap-2">
                                <p className="text-neutral-10">تعداد درس</p>
                                <p className="text-neutral-40">10 درس</p>
                            </div>
                            <div className="flex flex-col text-sm gap-2">
                                <p className="text-neutral-10">ساعت آموزشی</p>
                                <p className="text-neutral-40">16 ساعت</p>
                            </div>
                            <div className="flex flex-col text-sm gap-2">
                                <p className="text-neutral-10">ستاره</p>
                                <p className="text-neutral-40 flex items-center gap-[5px]">
                                    <CiStar />
                                    4.5
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <Button className="h-12 w-[140px] sm:w-[195px] xl:w-[245px] rounded-lg bg-on-error-40 border-primary-30 text-primary-30 border">قیمت: 1.950.000 تومان</Button>
                        <Button className="h-12 w-[140px] sm:w-[195px] xl:w-[245px] rounded-lg bg-primary-30 text-on-error-40">افزودن به سبد خرید</Button>
                    </div>
                </div>
            </div>
            <div className="w-full lg:w-[55%] h-[220px] md:h-[432px]">
                <img src="/images/pink_mobile.png" alt="" className="rounded-2xl w-full h-[220px] md:h-[432px]" />
            </div>
        </div>
    )
}

export default DetailSection;