import { Button } from "@/components/ui/button";
import NextPageSection from "@/components/NextPageSection";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const TransactionList = () => {
    const transactions = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
    ]

    return (
        <div className="flex flex-col gap-6" dir="ltr">
            <div className="w-full flex flex-row-reverse ">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    لیست تراکنش‌ها
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                </h2>
            </div>
            <Table>
                <TableHeader>
                    <TableRow className="h-[48px] text-[13px] text-[#1C1C22]">
                        <TableHead className="font-bold bg-[#E4F2FF] rounded-bl-2xl rounded-tl-2xl">رسید</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF]">مبلغ</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF]">تاریخ</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF]">استاد</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF]">وضعیت تراکنش‌ها</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF]">عنوان دوره</TableHead>
                        <TableHead className="font-bold bg-[#E4F2FF] rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {transactions.map(transactionItem => {
                        return (
                            <>
                                <TableRow className="h-[56px] text-[#575765] text-sm">
                                    <TableCell className="bg-white rounded-bl-2xl rounded-tl-2xl">
                                        <Button className="w-[93px] h-[32px] text-sm bg-[#003355] text-white rounded-lg ">
                                            مشاهده رسید
                                        </Button>
                                    </TableCell>
                                    <TableCell className="bg-white">مبلغ</TableCell>
                                    <TableCell className="bg-white">تاریخ</TableCell>
                                    <TableCell className="bg-white">استاد</TableCell>
                                    <TableCell className="bg-white">وضعیت تراکنش‌ها</TableCell>
                                    <TableCell className="bg-white">عنوان دوره</TableCell>
                                    <TableCell className="bg-white rounded-br-2xl rounded-tr-2xl w-[28px] text-right text-[#E85E26] text-[13px] font-bold">{transactionItem.id}</TableCell>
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
            {/* <div className="flex flex-col gap-6" dir="rtl">
                <div className="flex justify-center items-center bg-[#E4F2FF] shadow-md rounded-2xl h-[56px] w-full ">
                    <div className="w-[95%] justify-between flex text-[13px] font-bold">
                        <div className="w-[85%] flex justify-between items-center">
                            <p>ردیف</p>
                            <p>عنوان دوره</p>
                            <p>وضعیت تراکنش‌ها</p>
                            <p>استاد</p>
                            <p>تاریخ</p>
                            <p>مبلغ</p>
                        </div>
                        <p>رسید</p>
                    </div>
                </div>
                {transactions.map(transactionItem => {
                    return (
                        <div key={transactionItem.id} className="flex justify-center items-center bg-white shadow-md rounded-2xl h-[56px] w-full text-[#575765] ">
                            <div className="w-[95%] justify-between flex text-[13px] items-center">
                                <div className="w-[85%] flex justify-between items-center">
                                    <p className="text-[#E85E26] font-bold w-[28px]">{transactionItem.id}</p>
                                    <p>عنوان دوره</p>
                                    <p>وضعیت تراکنش‌ها</p>
                                    <p>استاد</p>
                                    <p>تاریخ</p>
                                    <p>مبلغ</p>
                                </div>
                                <Button className="w-[93px] h-[32px] text-sm bg-[#003355] text-white rounded-lg ">
                                    مشاهده رسید
                                </Button>
                            </div>
                        </div>
                    )
                })}
                <NextPageSection />
            </div> */}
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
        </div >
    )
}

export default TransactionList;