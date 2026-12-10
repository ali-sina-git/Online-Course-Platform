import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const UserAccount = () => {
    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    حساب کاربری
                </h2>
            </div>
            <div className="w-full flex flex-col items-center gap-5" dir="rtl" >
                <div className="w-full flex justify-center items-center h-[300px] ">
                    <div className="w-[240px] h-[240px] flex flex-col gap-2 items-center ">
                        <img src="/images/man4.jpg" alt="" className=" rounded-[100px] w-[176px] h-[176px] shadow-2xl" />
                        <div className="flex gap-2 flex-col items-center">
                            <p className="border-b-[#E85E26] border-b- text-[#1C1C22] pb-2 ">
                                نام کاربر
                            </p>
                            <p className="text-lg font-bold">
                                ایمیل یا شماره موبایل
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap w-full justify-between">
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="نام و نام خانوادگی" />
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="شماره موبایل" />
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="ایمیل" />
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="تاریخ تولد" />
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="رمز عبور" />
                    <Input type="text" className="w-[406px] h-[58px] border border-[#95C7FF] rounded-2xl mb-4 pr-4 " placeholder="تکرار رمز عبور" />
                </div>
                <Button className="bg-[#003355] text-white h-12 w-[456px]">ذخیره اطلاعات</Button>
            </div>
        </div>
    )
}

export default UserAccount;