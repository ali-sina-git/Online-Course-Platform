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

const CoursesManagement = () => {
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
                    <div className='w-1 h-12 rounded-[100px] bg-[#E85E26]'></div>
                    گزارش‌های کلی
                </h2>
            </div>
            <div dir="ltr" className="w-full h-[303px] flex flex-col justify-around items-center bg-white rounded-2xl shadow-md ">
                <div className="w-[95%] flex items-center" dir="rtl">
                    <div className="flex gap-2">
                        <Button className="bg-[#FAFCFF]">تیکت‌های ثبت شده</Button>
                        <Button className="bg-[#FAFCFF]">میانگین زمان پاسخگویی</Button>
                        <Button className="bg-[#FAFCFF]">تیکت‌های بسته شده</Button>
                        <Button className="bg-[#FAFCFF]">تیکت‌های دوره‌های مختلف</Button>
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
                    <div className='w-1 h-12 rounded-[100px] bg-[#E85E26]'></div>
                    لیست دوره‌ها
                </h2>
            </div>
            <div className="w-full flex justify-between">
                <div className='relative'>
                    <CiSearch className='w-4 h-4 absolute left-4 right-4 top-[13px] bottom-2.5' />
                    <input type="text" placeholder="عنوان" name="" id="" className="w-[309px] h-10 pr-[35px] text-sm border-[#95C7FF] border bg-[#E4F2FF] rounded-2xl " />
                </div>
                <div className="flex gap-2">
                    <Button className="bg-[#003355] text-white h-10 ">
                        افزودن دوره جدید
                        <IoAddCircleOutline />
                    </Button>
                </div>
            </div>
            <div className="w-full flex justify-between items-center">
                <div className="flex gap-2">
                    <Button>برنامه نویسی</Button>
                    <Button>طراحی و دیزاین</Button>
                    <Button>کسب و کار</Button>
                    <Button>فناوری</Button>
                </div>
                <div className="flex gap-2">
                    <Button>مبتدی</Button>
                    <Button>متوسط</Button>
                    <Button>پیشرفته</Button>
                </div>
                <div className="flex gap-2">
                    <Button>رایگان</Button>
                    <Button>غیر رایگان</Button>
                </div>
            </div>
            <Table dir="ltr" className="text-center">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-[#1C1C22] bg-[#E4F2FF]">
                        <TableHead className="font-bold text-center rounded-bl-2xl rounded-tl-2xl">قیمت</TableHead>
                        <TableHead className="font-bold text-center">تعداد دانشجویان</TableHead>
                        <TableHead className="font-bold text-center">سطح</TableHead>
                        <TableHead className="font-bold text-center">دسته‌بندی</TableHead>
                        <TableHead className="font-bold text-center">مدرس</TableHead>
                        <TableHead className="font-bold text-center">نام دوره</TableHead>
                        <TableHead className="font-bold text-center rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {courses.map(coursesItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-[#575765] text-sm bg-white hover:bg-gray-300">
                                    <TableCell className=" rounded-bl-2xl rounded-tl-2xl">مبلغ</TableCell>
                                    <TableCell className="">تعداد</TableCell>
                                    <TableCell className="">مبتدی</TableCell>
                                    <TableCell className="">طراحی و دیزاین</TableCell>
                                    <TableCell className="">نام مدرس</TableCell>
                                    <TableCell className="">نام دوره</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-right text-[#E85E26] text-[13px] font-bold">
                                        <div className="flex gap-3">
                                            <span className="rounded-[100px]">
                                                {coursesItem.id}
                                            </span>
                                            <Button className="w-0.5 h-1 text-[#1C1C22] -mr-4">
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

export default CoursesManagement;