import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const UserComments = () => {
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
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-[#E85E26]'></div>
                    نظرات و سوالات ثبت شده
                </h2>
            </div>
            <Table dir="ltr">
                <TableHeader>
                    <TableRow className="h-12 text-[13px] text-[#1C1C22] bg-[#E4F2FF]">
                        <TableHead className="font-bold rounded-bl-2xl rounded-tl-2xl text-center">متن</TableHead>
                        <TableHead className="font-bold">ساعت</TableHead>
                        <TableHead className="font-bold">تاریخ</TableHead>
                        <TableHead className="font-bold">نوع</TableHead>
                        <TableHead className="font-bold rounded-br-2xl rounded-tr-2xl">ردیف</TableHead>
                    </TableRow>
                </TableHeader>
                <div className="mt-5"></div>
                <TableBody>
                    {transactions.map(transactionItem => {
                        return (
                            <>
                                <TableRow className="h-14 text-[#575765] text-sm bg-white hover:bg-gray-300">
                                    <TableCell className="rounded-bl-2xl rounded-tl-2xl text-center" dir="rtl">
                                        لورم ایپسوم متن ساختگی با تولید  نامفهوم از صنعت چاپ،...
                                    </TableCell>
                                    <TableCell className="">ساعت</TableCell>
                                    <TableCell className="">تاریخ</TableCell>
                                    <TableCell className="">سوال</TableCell>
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

export default UserComments;