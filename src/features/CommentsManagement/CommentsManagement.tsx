import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { Button } from '@/components/ui/button';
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
import { BiDotsVerticalRounded } from "react-icons/bi";

const CommentsManagement = () => {
    const courses = [
        { id: 1, status: 'رد شده' },
        { id: 2, status: 'تایید شده' },
        { id: 3, status: 'رد شده' },
        { id: 4, status: 'در انتظار تایید' },
        { id: 5, status: 'رد شده' },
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
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    گزارش‌های کلی
                </h2>
            </div>
            <div className="flex gap-2">
                <Button className="h-10">نظرات ثبت شده</Button>
                <Button className="h-10">امتیازات ثبت شده هر دوره</Button>
            </div>
            <div dir="ltr" className="w-full h-[327px] flex flex-col justify-around items-center bg-on-error-40 rounded-2xl shadow-md ">
                <div className="w-[95%] flex justify-between items-center" dir="rtl">
                    <p className="font-semibold text-[13px]">نظرات ثبت شده</p>
                    <div className="flex gap-2">
                        <Button className="bg-primary-99">روزانه</Button>
                        <Button className="bg-primary-99">ماهانه</Button>
                        <Button className="bg-primary-99">سالانه</Button>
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
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    لیست نظرات کاربران
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className='relative'>
                    <CiSearch className='w-4 h-4 absolute left-4 right-4 top-[13px] bottom-2.5' />
                    <input type="text" placeholder="عنوان" name="" id="" className="w-[309px] h-10 pr-[35px] text-sm border-primary-80 border bg-primary-95 rounded-2xl " />
                </div>
                <div className="flex gap-2">
                    <Button>تایید شده</Button>
                    <Button>در انتظار تایید</Button>
                    <Button>رد شده</Button>
                </div>
            </div>
            <Table dir="ltr" className="text-center">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-neutral-10 bg-primary-95">
                        <TableHead className="font-bold text-center rounded-bl-2xl rounded-tl-2xl">وضعیت</TableHead>
                        <TableHead className="font-bold text-center">امتیاز</TableHead>
                        <TableHead className="font-bold text-center">نظر</TableHead>
                        <TableHead className="font-bold text-center">نام دوره</TableHead>
                        <TableHead className="font-bold text-center">نام کاربر</TableHead>
                        <TableHead className="font-bold text-center rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {courses.map(coursesItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-neutral-40 text-sm bg-on-error-40 hover:bg-gray-300">
                                    <TableCell className="rounded-bl-2xl rounded-tl-2xl">{coursesItem.status}</TableCell>
                                    <TableCell className="">امتیاز</TableCell>
                                    <TableCell className="">نظر</TableCell>
                                    <TableCell className="">نام دوره</TableCell>
                                    <TableCell className="">نام کاربر</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-right text-complementary-60 text-[13px] font-bold">
                                        <div className="flex gap-3">
                                            <span>
                                                {coursesItem.id}
                                            </span>
                                            <Button className="w-1 h-1 text-neutral-10 -mr-4">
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

export default CommentsManagement;