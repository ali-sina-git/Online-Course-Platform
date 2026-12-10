import { CiCircleCheck } from "react-icons/ci";

const CourseAchievement = () => {
    return (
        <div className="flex mt-20 w-full justify-center items-center">
            <div className="w-[90%] flex flex-col gap-8">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-lg'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    آنچه در این دوره می‌آموزید
                </h2>
                <div className="bg-[#FAFCFF] w-full h-[250px] sm:h-[200px] md:h-[190px] lg:h-[160px] flex justify-center items-center shadow-md rounded-2xl">
                    <div className="w-[95%] pt-5 pb-5 flex justify-between text-right flex-wrap gap-2">
                        <div className="flex flex-col justify-between gap-1">
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                یادگیری پایه‌های طراحی
                            </p>
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                طراحی المان‌ها و کامپوننت‌ها
                            </p>
                        </div>
                        <div className="flex flex-col justify-between">
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                آشنایی با اصول رنگ، تایپوگرافی و چینش عناصر
                            </p>
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                پروتوتایپ و تست تعاملی
                            </p>
                        </div>
                        <div className="flex flex-col justify-between">
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                تسلط بر نرم‌افزارهایی مثل Figma و Adobe XD
                            </p>
                            <p className="flex items-center gap-4">
                                <CiCircleCheck className="w-4 h-4" />
                                آماده‌سازی فایل‌ها برای توسعه‌دهندگان
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseAchievement;