import { CiCircleCheck } from "react-icons/ci";

const CourseAbilities = () => {
    return (
        <div className="flex mt-20 w-full justify-center items-center">
            <div className="w-[90%] flex flex-col gap-8">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-lg'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    ویژگی‌های دوره
                </h2>
                <div className="w-full flex justify-between flex-col lg:flex-row gap-5 lg:gap-0">
                    <div className="flex justify-between w-full lg:w-[49.5%] flex-col sm:flex-row gap-5 sm:gap-0">
                        <div className="rounded-2xl bg-[#FFF9F7] h-[114px] w-full sm:w-[49%] shadow-md text-center flex items-center ">
                            <div className="flex mr-5 gap-2">
                                <CiCircleCheck className="w-4 h-4" />
                                <div className="flex flex-col gap-2">
                                    <p className="text-[15px] text-[#1C1C22] font-bold">آموزش عملی و پروژه‌محور</p>
                                    <p className="text-sm text-[#575765]">تمرین‌های واقعی برای تقویت مهارت</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl bg-[#FFF9F7] h-[114px] w-full sm:w-[49%] shadow-md text-center flex items-center ">
                            <div className="flex mr-5 gap-2">
                                <CiCircleCheck className="w-4 h-4" />
                                <div className="flex flex-col gap-2">
                                    <p className="text-[15px] text-[#1C1C22] font-bold">تسلط بر ابزارهای حرفه‌ای</p>
                                    <p className="text-sm text-[#575765]">تسلط بر Figma و Adobe XD.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between w-full lg:w-[49.5%] flex-col sm:flex-row gap-5 sm:gap-0">
                        <div className="rounded-2xl bg-[#FFF9F7] h-[114px] w-full sm:w-[49%] shadow-md text-center flex items-center ">
                            <div className="flex mr-5 gap-2">
                                <CiCircleCheck className="w-4 h-4" />
                                <div className="flex flex-col gap-2">
                                    <p className="text-[15px] text-[#1C1C22] font-bold">شروع آسان و یادگیری سریع</p>
                                    <p className="text-sm text-[#575765]">یادگیری اصول و تکنیک‌ها در کمترین زمان</p>
                                </div>
                            </div>
                        </div>
                        <div className="rounded-2xl bg-[#FFF9F7] h-[114px] w-full sm:w-[49%] shadow-md text-center flex items-center ">
                            <div className="flex mr-5 gap-2">
                                <CiCircleCheck className="w-4 h-4" />
                                <div className="flex flex-col gap-2">
                                    <p className="text-[15px] text-[#1C1C22] font-bold">آماده‌سازی برای بازار کار</p>
                                    <p className="text-sm text-[#575765]">مهارت‌ها و نمونه‌کارهای واقعی</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseAbilities;