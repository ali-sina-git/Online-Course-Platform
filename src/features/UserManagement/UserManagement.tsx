import { Button } from "@/components/ui/button";
import { CiSearch } from "react-icons/ci";
import NextPageSection from "@/components/NextPageSection";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { BiDotsVerticalRounded } from "react-icons/bi";

const UserManagement = () => {
    const courses = [
        { id: 1, status: 'غیرفعال' },
        { id: 2, status: 'فعال' },
        { id: 3, status: 'غیرفعال' },
        { id: 4, status: 'فعال' },
        { id: 5, status: 'فعال' },
    ]
    const data = [
        { name: '1am', pv: 82 },
        { name: '2am', pv: 65 },
        { name: '3am', pv: 82 },
        { name: '4am', pv: 23 },
        { name: '5am', pv: 60 },
        { name: '6am', pv: 20 },
        { name: '7am', pv: 62 },
        { name: '8am', pv: 41 },
        { name: '9am', pv: 80 },
        { name: '10am', pv: 38 },
        { name: '11am', pv: 64 },
        { name: '12am', pv: 79 },
        { name: '1pm', pv: 37 },
        { name: '2pm', pv: 38 },
        { name: '3pm', pv: 60 },
        { name: '4pm', pv: 58 },
        { name: '5pm', pv: 18 },
        { name: '6pm', pv: 10 },
        { name: '7pm', pv: 90 },
        { name: '8pm', pv: 100 },
        { name: '9pm', pv: 65 },
        { name: '10pm', pv: 83 },
        { name: '11pm', pv: 85 },
        { name: '12am', pv: 42 },
    ]

    return (
        <div className="flex flex-col gap-6" dir="rtl">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    گزارش‌های کلی
                </h2>
            </div>
            <div dir="ltr" className="w-full h-[303px] flex flex-col justify-around items-center bg-white rounded-2xl shadow-md ">
                <div className="w-[95%] flex justify-between items-center" dir="rtl">
                    <p className="font-semibold">کاربران روزانه</p>
                    <div className="flex gap-2">
                        <Button className="bg-[#FAFCFF]">روزانه</Button>
                        <Button className="bg-[#FAFCFF]">ماهانه</Button>
                        <Button className="bg-[#FAFCFF]">سالانه</Button>
                    </div>
                </div>
                <BarChart
                    style={{ width: '95%', maxWidth: '95%', maxHeight: '215px', aspectRatio: 1.618, fontSize: '12px' }}
                    responsive
                    data={data}
                    margin={{
                        top: 20,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Bar dataKey="pv" stackId="a" fill="#8884d8" background />
                    <Bar dataKey="uv" stackId="a" fill="#82ca9d" background />
                    <RechartsDevtools />
                </BarChart>
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    لیست کاربران
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className='relative'>
                    <CiSearch className='w-[16px] h-[16px] absolute left-[16px] right-[16px] top-[13px] bottom-[10px]' />
                    <input type="text" placeholder="عنوان" name="" id="" className="w-[309px] h-[40px] pr-[35px] text-sm border-[#95C7FF] border-[1px] bg-[#E4F2FF] rounded-2xl " />
                </div>
                <div className="flex gap-2">
                    <Button>فعال</Button>
                    <Button>غیرفعال</Button>
                    <Button>1 دوره</Button>
                    <Button>2 دوره</Button>
                    <Button>بیش از 2 دوره</Button>
                </div>
            </div>
            <Table dir="ltr" className="text-center">
                <TableHeader>
                    <TableRow className="h-[48px] text-[13px] text-[#1C1C22] bg-[#E4F2FF]">
                        <TableHead className="font-bold text-center rounded-bl-2xl rounded-tl-2xl">کل پرداختی‌ها</TableHead>
                        <TableHead className="font-bold text-center">تعداد دوره‌ها</TableHead>
                        <TableHead className="font-bold text-center">تاریخ عضویت</TableHead>
                        <TableHead className="font-bold text-center">وضعیت</TableHead>
                        <TableHead className="font-bold text-center">ایمیل/ شماره تماس</TableHead>
                        <TableHead className="font-bold text-center">نام کاربر</TableHead>
                        <TableHead className="font-bold text-center rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {courses.map(coursesItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-[#575765] text-sm bg-white hover:bg-gray-300">
                                    <TableCell className="rounded-bl-2xl rounded-tl-2xl">مبلغ</TableCell>
                                    <TableCell className="">تعداد</TableCell>
                                    <TableCell className="">تاریخ</TableCell>
                                    <TableCell className="">{coursesItem.status}</TableCell>
                                    <TableCell className="">ایمیل</TableCell>
                                    <TableCell className="">نام کاربر</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-right text-[#E85E26] text-[13px] font-bold">
                                        <div className="flex gap-3">
                                            <span>
                                                {coursesItem.id}
                                            </span>
                                            <Button className="w-1 h-1 text-[#1C1C22] -mr-4">
                                                <BiDotsVerticalRounded />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                                <div className="mt-5"></div>
                            </>
                        )
                    })}
                </TableBody>
            </Table>
            <div dir="rtl">
                <NextPageSection />
            </div>
        </div>
    )
}

export default UserManagement;