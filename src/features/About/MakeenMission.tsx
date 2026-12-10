import { CiCircleCheck } from "react-icons/ci";

const MakeenMission = () => {
    return (
        <div className="w-full flex items-center justify-center">
            <div className="w-[90%] flex flex-col gap-6">
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    ماموریت‌های مکین
                </h2>
                <div className="w-full flex justify-between flex-col lg:flex-row lg:gap-0 gap-5 ">
                    <div className="bg-primary-95 w-full lg:w-[49%] h-[190px] sm:h-[152px] rounded-2xl flex justify-center items-center ">
                        <div className="w-[90%] h-[130px] sm:h-[90px] flex flex-col gap-6">
                            <p className="flex gap-2.5 items-center text-[15px]">
                                <CiCircleCheck />
                                دسترسی همگانی به آموزش
                            </p>
                            <p className="text-neutral-40 text-sm ">مأموریت مکین این است که یادگیری را برای همه در هر زمان و مکان ممکن کند. ما می‌خواهیم هیچ مانعی مثل هزینه، زمان یا محدودیت جغرافیایی جلوی رشد افراد قرار نگیرد.</p>
                        </div>
                    </div>
                    <div className="bg-primary-95 w-full lg:w-[49%] h-[190px] sm:h-[152px] rounded-2xl flex justify-center items-center ">
                        <div className="w-[90%] h-[130px] sm:h-[90px] flex flex-col gap-6">
                            <p className="flex gap-2.5 items-center text-[15px]">
                                <CiCircleCheck />
                                توانمندسازی برای آینده
                            </p>
                            <p className="text-neutral-40 text-sm">مکین متعهد است با ارائه آموزش‌های کاربردی و به‌روز، افراد را برای ورود به بازار کار و مواجهه با چالش‌های آینده آماده کند و مسیر پیشرفت شغلی و شخصی آن‌ها را هموار سازد.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MakeenMission;