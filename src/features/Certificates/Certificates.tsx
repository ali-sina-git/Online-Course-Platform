import { Button } from "@/components/ui/button";

const Certificates = () => {
    const certificateList = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
    ]
    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    گواهینامه‌ها
                </h2>
            </div>
            <div className="flex flex-col gap-5" dir="rtl">
                {certificateList.map(certificateItem => {
                    return (
                        <div key={certificateItem.id} className="w-full h-90 xl:h-36 bg-on-error-40 shadow-md rounded-2xl flex justify-center items-center ">
                            <div className="w-[95%] h-65 xl:h-28 flex-wrap  xl:flex-row flex justify-between gap-5 xl:gap-0 ">
                                <img src="/images/certificate.png" alt="" className="w-[158px] h-28 " />
                                <div className="flex flex-col justify-between">
                                    <p className="text-neutral-10 text-[13px] ">طراحی رابط کاربری حرفه‌ای با Figma</p>
                                    <p className="text-neutral-40">نازنین هاشمی</p>
                                    <div className="bg-primary-95 w-[320px] sm:w-[440px] h-8 flex justify-center items-center rounded-lg text-[13px] text-neutral-40 ">
                                        <div className="w-[95%] flex justify-between">
                                            <p>تاریخ صدور: 1404/08/05</p>
                                            <p>کد یکتا:115874</p>
                                            <p>وضعیت: صادر شده</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-row xl:flex-col justify-between xl:w-auto w-full">
                                    <Button className="w-[153px] bg-primary-30 text-on-error-40 ">
                                        دانلود گواهینامه
                                    </Button>
                                    <Button className="w-[153px] text-primary-30 border-primary-30 border ">
                                        اشتراک گذاری
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            {/* <div className="w-full justify-between flex mt-8">
                <div className="w-full flex justify-center items-center h-[550px] ">
                    <div className="w-[285px] h-[320px] flex flex-col gap-8 items-center ">
                        <div className="bg-[#FAFCFF] rounded-[100px] w-[176px] h-[176px] shadow-lg flex justify-center items-center ">
                            <img src="/images/certificate2.png" alt="" />
                        </div>
                        <div className="flex gap-6 flex-col items-center">
                            <p>
                                .شما تاکنون گواهینامه‌ای را دریافت نکرده‌اید
                            </p>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default Certificates;