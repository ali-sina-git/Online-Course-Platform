import { Button } from "@/components/ui/button";
import NextPageSection from "@/components/NextPageSection";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const ReceivedMessages = () => {
    const transactions = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
    ]

    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    پیام‌های دریافتی
                </h2>
            </div>
            <Table dir="ltr">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-[#1C1C22] bg-[#E4F2FF]">
                        <TableHead className="font-bold rounded-bl-2xl rounded-tl-2xl">پیام</TableHead>
                        <TableHead className="font-bold">ساعت</TableHead>
                        <TableHead className="font-bold">تاریخ</TableHead>
                        <TableHead className="font-bold">عنوان پیام</TableHead>
                        <TableHead className="font-bold rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {transactions.map(transactionItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-[#575765] text-sm bg-white hover:bg-gray-300">
                                    <TableCell className="rounded-bl-2xl rounded-tl-2xl">
                                        <Button className="text-white bg-[#003355] ">مشاهده پیام</Button>
                                    </TableCell>
                                    <TableCell className="">ساعت</TableCell>
                                    <TableCell className="">تاریخ</TableCell>
                                    <TableCell className="">عنوان پیام</TableCell>
                                    <TableCell className=" rounded-br-2xl rounded-tr-2xl w-7 text-[#E85E26] text-[13px] font-bold">
                                        <div className="flex gap-3 justify-end">
                                            {transactionItem.id}
                                        </div>
                                    </TableCell>
                                </TableRow>
                                <div className="mt-5"></div>
                            </>
                        )
                    })}
                </TableBody>
            </Table>
            <NextPageSection />
            {/* <div className="w-full justify-between flex mt-8 flex-row-reverse">
                <div className="w-full flex justify-center items-center h-[550px] ">
                    <div className="w-[239px] h-[320px] flex flex-col gap-8 items-center ">
                        <div className="bg-[#FAFCFF] rounded-[100px] w-[176px] h-[176px] shadow-lg flex justify-center items-center ">
                            <img src="/images/wallet.png" alt="" />
                        </div>
                        <div className="flex gap-6 flex-col items-center">
                            <p>
                                .شما تاکنون تراکنشی را انجام نداده‌اید
                            </p>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default ReceivedMessages;