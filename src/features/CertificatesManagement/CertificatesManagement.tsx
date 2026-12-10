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
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { BiDotsVerticalRounded } from "react-icons/bi";
import { IoAddCircleOutline } from "react-icons/io5";

const CertificatesManagement = () => {
    const courses = [
        { id: 1, status: 'غیرفعال' },
        { id: 2, status: 'فعال' },
        { id: 3, status: 'غیرفعال' },
        { id: 4, status: 'فعال' },
        { id: 5, status: 'فعال' },
    ]
    const data = [
        { name: 'Jan', pv: 60 },
        { name: 'Feb', pv: 79 },
        { name: 'Mar', pv: 37 },
        { name: 'Apr', pv: 52 },
        { name: 'May', pv: 18 },
        { name: 'Jun', pv: 17 },
        { name: 'Jul', pv: 53 },
        { name: 'Aug', pv: 42 },
        { name: 'Sep', pv: 44 },
        { name: 'Oct', pv: 80 },
        { name: 'Nov', pv: 45 },
        { name: 'Dec', pv: 90 },
    ]

    return (
        <div className="flex flex-col gap-6" dir="rtl">
            <div className="w-full flex">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    گزارش‌های کلی
                </h2>
            </div>
            <div dir="ltr" className="w-full h-[303px] flex flex-col justify-around items-center bg-on-error-40 rounded-2xl shadow-md ">
                <div className="w-[95%] flex items-center justify-between" dir="rtl">
                    <p className="text-[13px] font-semibold">گواهینامه‌های صادر شده</p>
                    <div className="flex gap-2">
                        <Button className="bg-primary-99">روزانه</Button>
                        <Button className="bg-primary-99">ماهانه</Button>
                        <Button className="bg-primary-99">سالانه</Button>
                    </div>
                </div>
                <LineChart
                    style={{ width: '95%', height: '215px', maxHeight: '70vh', aspectRatio: 1.618, fontSize: '12px' }}
                    responsive
                    data={data}
                    margin={{
                        top: 5,
                        right: 0,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis width="auto" />
                    <Tooltip />
                    <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
                    <RechartsDevtools />
                </LineChart>
            </div>
            <div className="w-full flex">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    لیست گواهینامه‌ها کاربران
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className='relative'>
                    <CiSearch className='w-4 h-4 absolute left-4 right-4 top-[13px] bottom-2.5' />
                    <input type="text" placeholder="عنوان" name="" id="" className="w-[309px] h-10 pr-[35px] text-sm border-primary-80 border bg-primary-95 rounded-2xl " />
                </div>
                <div className="flex gap-2">
                    <Button>صادر شده</Button>
                    <Button>در انتظار تایید</Button>
                    <Button>رد شده</Button>
                </div>
            </div>
            <Table dir="ltr" className="text-center">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-neutral-10 bg-primary-95">
                        <TableHead className="font-bold text-center rounded-bl-2xl rounded-tl-2xl">دفعات دانلود</TableHead>
                        <TableHead className="font-bold text-center">تاریخ</TableHead>
                        <TableHead className="font-bold text-center">وضعیت</TableHead>
                        <TableHead className="font-bold text-center">دوره</TableHead>
                        <TableHead className="font-bold text-center">نام کاربر</TableHead>
                        <TableHead className="font-bold text-center">گواهینامه ID</TableHead>
                        <TableHead className="font-bold text-center rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {courses.map(coursesItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-neutral-40 text-sm bg-on-error-40 hover:bg-gray-300">
                                    <TableCell className=" rounded-bl-2xl rounded-tl-2xl">تعداد</TableCell>
                                    <TableCell className="">تاریخ</TableCell>
                                    <TableCell className="">صادر شده</TableCell>
                                    <TableCell className="">برنامه نویسی</TableCell>
                                    <TableCell className="">نام کاربر</TableCell>
                                    <TableCell className="">ID</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-right text-complementary-60 text-[13px] font-bold">
                                        <div className="flex gap-3">
                                            <span className="rounded-[100px]">
                                                {coursesItem.id}
                                            </span>
                                            <Button className="w-0.5 h-1 text-neutral-10 -mr-4">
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
            <div className="w-full flex">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    لیست درخواست گواهینامه‌ها
                </h2>
            </div>
            <Table dir="ltr" className="text-center">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-neutral-10 bg-primary-95">
                        <TableHead className="font-bold text-center rounded-bl-2xl rounded-tl-2xl">تایید/ عدم تایید</TableHead>
                        <TableHead className="font-bold text-center">تاریخ</TableHead>
                        <TableHead className="font-bold text-center">درصد تکمیل دوره</TableHead>
                        <TableHead className="font-bold text-center">دوره</TableHead>
                        <TableHead className="font-bold text-center">نام کاربر</TableHead>
                        <TableHead className="font-bold text-center rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {courses.map(coursesItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-neutral-40 text-sm bg-white hover:bg-gray-300">
                                    <TableCell className=" rounded-bl-2xl rounded-tl-2xl">
                                        <Button className="border border-primary-30 text-primary-30 mr-1">عدم تایید</Button>
                                        <Button className="bg-primary-30 text-on-error-40">تایید</Button>
                                    </TableCell>
                                    <TableCell className="">تاریخ</TableCell>
                                    <TableCell className="">50%</TableCell>
                                    <TableCell className="">برنامه نویسی</TableCell>
                                    <TableCell className="">نام کاربر</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-right text-complementary-60 text-[13px] font-bold">
                                        <div className="flex gap-3">
                                            <span className="rounded-[100px]">
                                                {coursesItem.id}
                                            </span>
                                            <Button className="w-0.5 h-1 text-neutral-10 -mr-4">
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
            <div className="w-full flex justify-between">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    گواهینامه دوره ها
                </h2>
                <div className="flex gap-2">
                    <Button className="bg-primary-30 text-white h-10 ">
                        افزودن دوره جدید
                        <IoAddCircleOutline />
                    </Button>
                </div>
            </div>
            <div dir="rtl">
                <NextPageSection />
            </div>
        </div>
    )
}

export default CertificatesManagement;