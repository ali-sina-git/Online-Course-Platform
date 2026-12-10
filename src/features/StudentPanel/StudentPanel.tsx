import { RiMessage2Line } from "react-icons/ri";
import { FiArrowLeftCircle } from "react-icons/fi";

const StudentPanel = () => {
    return (
        <div className="">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    گزارش وضعیت
                </h2>
            </div>
            <div className="w-full justify-between flex mt-8 flex-wrap gap-3 lg:gap-1 xl:gap-0">
                <div className="w-[270px] h-[70px] bg-[#FAFCFF] shadow-md rounded-2xl flex justify-center items-center ">
                    <div className="w-[220px] flex justify-between items-center ">
                        <div className="w-[140px] flex gap-4 ">
                            <p className="flex gap-2 items-center">
                                تعداد پیام‌ها :
                                <RiMessage2Line className="w-4 h-4" />
                            </p>
                            <p>5</p>
                        </div>
                        <div className=" flex items-center justify-center" >
                            <FiArrowLeftCircle className="w-5 h-5" />
                        </div>
                    </div>
                </div>
                <div className="w-[270px] h-[70px] bg-[#FAFCFF] shadow-md rounded-2xl flex justify-center items-center ">
                    <div className="w-[220px] flex justify-between items-center ">
                        <div className="w-[140px] flex gap-4 ">
                            <p className="flex gap-2 items-center">
                                تعداد دوره‌ها :
                                <RiMessage2Line className="w-4 h-4" />
                            </p>
                            <p>7</p>
                        </div>
                        <div className=" flex items-center justify-center" >
                            <FiArrowLeftCircle className="w-5 h-5" />
                        </div>
                    </div>
                </div>
                <div className="w-[270px] h-[70px] bg-[#FAFCFF] shadow-md rounded-2xl flex justify-center items-center ">
                    <div className="w-[220px] flex justify-between items-center ">
                        <div className="w-[160px] flex gap-4 ">
                            <p className="flex gap-2 items-center">
                                تعداد تراکنش‌ها :
                                <RiMessage2Line className="w-4 h-4" />
                            </p>
                            <p>4</p>
                        </div>
                        <div className=" flex items-center justify-center" >
                            <FiArrowLeftCircle className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StudentPanel;