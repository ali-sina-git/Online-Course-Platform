import { Button } from "@/components/ui/button";

const Wallet = () => {
    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    کیف پول
                </h2>
            </div>
            <div dir="rtl" className="w-[full] h-60 sm:h-40 xl:h-[126px] flex justify-center items-center bg-white rounded-2xl shadow-md ">
                <div className="w-[95%] h-[91px] flex justify-between ">
                    <div className="flex flex-col gap-8 ">
                        <p>اعتبار فعلی شما در مــکیــن</p>
                        <p className="text-[#575765] text-sm ">اعتبار کیف پول شما هنگام خرید دوره‌ها قابل استفاده است. برای افزایش اعتبار، دکمه شارژ کیف پول را بزنید.</p>
                    </div>
                    <div className="flex flex-col justify-between text-left ">
                        <p className="text-lg">1000.000.000 تومان</p>
                        <Button className="w-[143px] h-[44px] bg-[#003355] text-white ">
                            شارژ کیف پول
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Wallet;