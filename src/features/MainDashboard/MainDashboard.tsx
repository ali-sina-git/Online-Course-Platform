import { RiUserLine } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import { BiMessageError } from "react-icons/bi";
import { IoMdExit } from "react-icons/io"
import { LuNotebookText } from "react-icons/lu";
import { PiWalletBold } from "react-icons/pi";
import { Button } from "@/components/ui/button";
import { FaRegEye } from "react-icons/fa6";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import NewUsers from "./MainDashboard/NewUsers";
import { LuNotepadText } from "react-icons/lu";
import { BsArrowUpSquare } from "react-icons/bs";
import { PiXSquare } from "react-icons/pi";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const MainDashboard = () => {
    const workQueue = [
        { id: 1, text: ' نظرات در انتظار تایید', num: 10 },
        { id: 2, text: ' تیکت‌های پشتیبانی جدید', num: 15 },
        { id: 3, text: ' پرداخت‌های ناموفق', num: 8 },
    ]
    const data = [
        { name: 2016, uv: 6000 },
        { name: 2017, uv: 9000 },
        { name: 2018, uv: 22000 },
        { name: 2019, uv: 50000 },
        { name: 2020, uv: 8000 },
        { name: 2021, uv: 12000 },
        { name: 2022, uv: 50000 },
        { name: 2023, uv: 100000 },
    ]

    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-[#E85E26]'></div>
                    گزارش‌های کلی
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className="w-[102px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-16 flex items-center "><RiUserLine className="w-6 h-6" /></p>
                            <p className="text-[15px]">کاربر</p>
                        </div>
                        <div className="h-10 w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold ">2420</p>
                        </div>
                    </div>
                </div>
                <div className="w-[148px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><PiHeadphones className="w-6 h-6" /></p>
                            <p className="text-[15px]">تیکت پشتیبانی باز</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold ">241</p>
                        </div>
                    </div>
                </div>
                <div className="w-[135px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><BiMessageError className="w-6 h-6" /></p>
                            <p className="text-[15px]">نظرات ثبت شده</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold text-center ">1020</p>
                        </div>
                    </div>
                </div>
                <div className="w-[151px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><IoMdExit className="w-6 h-6" /></p>
                            <p className="text-[15px]">ثبت نام انجام شده</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold text-center ">1524</p>
                        </div>
                    </div>
                </div>
                <div className="w-[102px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><LuNotebookText className="w-6 h-6" /></p>
                            <p className="text-[15px]">دوره فعال</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold text-center ">10</p>
                        </div>
                    </div>
                </div>
                <div className="w-[138px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><PiWalletBold className="w-6 h-6" /></p>
                            <p className="text-[15px]">درآمد کل</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold text-center ">200.000.000</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    گزارش‌های فروش و دوره‌ها
                </h2>
            </div>
            <div className="flex gap-2">
                <Button className="h-10">تعداد ثبت نام در دوره‌ها</Button>
                <Button className="h-10">فروش دوره‌ها</Button>
                <Button className="h-10">دوره‌های پرطرفدار</Button>
            </div>
            <div dir="ltr" className="w-full h-[327px] flex flex-col justify-around items-center bg-white rounded-2xl shadow-md ">
                <div className="w-[95%] flex justify-between items-center" dir="rtl">
                    <p className="font-semibold">نمودار تعداد ثبت نام در دوره‌ها</p>
                    <div className="flex gap-2">
                        <Button className="bg-[#FAFCFF]">روزانه</Button>
                        <Button className="bg-[#FAFCFF]">ماهانه</Button>
                        <Button className="bg-[#FAFCFF]">سالانه</Button>
                    </div>
                </div>
                <AreaChart
                    style={{ width: '95%', maxWidth: '95%', maxHeight: '223px', aspectRatio: 1.618 }}
                    responsive
                    data={data}
                    margin={{
                        top: 20,
                        right: 0,
                        left: 0,
                        bottom: 0,
                    }}
                    onContextMenu={(_, e) => e.preventDefault()}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                    <RechartsDevtools />
                </AreaChart>
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    صف کارها
                </h2>
            </div>
            <div className="flex gap-2">
                {workQueue.map(workItem => {
                    return (
                        <div key={workItem.id} className="w-[294px] h-[224px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                            <div className="w-[246px] h-[160px] flex flex-col gap-4">
                                <div className="w-full flex justify-between">
                                    <div className="w-[56px] h-[56px] bg-[#FFE2D8] rounded-2xl flex justify-center items-center ">
                                        +5
                                    </div>
                                    <div className="w-[56px] h-[56px] bg-[#E4F2FF] rounded-2xl flex justify-center items-center ">
                                        <img src="/images/Avatar.png" alt="" />
                                    </div>
                                    <div className="w-[56px] h-[56px] bg-[#E4F2FF] rounded-2xl flex justify-center items-center ">
                                        <img src="/images/Avatar.png" alt="" />
                                    </div>
                                    <div className="w-[56px] h-[56px] bg-[#E4F2FF] rounded-2xl flex justify-center items-center ">
                                        <img src="/images/Avatar.png" alt="" />
                                    </div>
                                </div>
                                <div className="font-semibold flex justify-center gap-1">
                                    <span className="text-[#E85E26]">{workItem.num}</span>
                                    <span>{workItem.text}</span>
                                </div>
                                <Button className="bg-[#003355] text-white h-10">
                                    <FaRegEye />
                                    مشاهده
                                </Button>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    آخرین فعالیت‌ها
                </h2>
            </div>
            <div className="w-full h-[288px] bg-white rounded-lg shadow-md">
                <Tabs defaultValue="newUsers" className="w-full" dir="rtl">
                    <TabsList className="w-full h-[48px] bg-0 p-0">
                        <div className="w-full h-[48px] flex text-[#003355]">
                            <TabsTrigger className="border-1 border-[#003355] font-semibold rounded-[0] rounded-tr-lg" value="newUsers">کاربران جدید</TabsTrigger>
                            <TabsTrigger className="border-1 border-[#003355] font-semibold rounded-[0] " value="lastPayments">آخرین پرداخت‌ها</TabsTrigger>
                            <TabsTrigger className="border-1 border-[#003355] font-semibold rounded-[0] rounded-tl-lg" value="lastUpdates">آخرین آپدیت‌ها</TabsTrigger>
                        </div>
                    </TabsList>
                    <TabsContent value="newUsers"><NewUsers /></TabsContent>
                    <TabsContent value="lastPayments"></TabsContent>
                    <TabsContent value="lastUpdates"></TabsContent>
                </Tabs>
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    پشتیبانی
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className="w-[270px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><PiXSquare className="w-6 h-6" /></p>
                            <p className="text-[15px]">تیکت‌های بسته شده</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold ">110</p>
                        </div>
                    </div>
                </div>
                <div className="w-[270px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><BsArrowUpSquare className="w-6 h-6" /></p>
                            <p className="text-[15px]">تیکت های ارسال شده</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold ">58</p>
                        </div>
                    </div>
                </div>
                <div className="w-[270px] h-[150px] bg-white rounded-2xl shadow-md flex justify-center items-center ">
                    <div className="h-[134px]">
                        <div className="flex flex-col gap-2 items-center h-[94px]">
                            <p className="h-[64px] flex items-center "><LuNotepadText className="w-6 h-6" /></p>
                            <p className="text-[15px]">دوره‌های منتشر شده</p>
                        </div>
                        <div className="h-[40px] w-full flex justify-center">
                            <p className="text-[#E85E26] text-[20px] font-semibold ">1020</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainDashboard;