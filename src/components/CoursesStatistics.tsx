import { SlClock } from "react-icons/sl";
import { IoBookOutline } from "react-icons/io5";
import { BsMortarboard } from "react-icons/bs";

const CoursesStatistics = () => {
    return (
        <div className=" w-full flex items-center justify-center bg-[#003355] h-[90px] sm:h-[112px] rounded-[16px] text-white">
            <div className="w-[90%] flex items-center justify-between h-[64px]">
                <div className='w-[100px] sm:w-[164px] h-[64px] flex gap-[8px] justify-center'>
                    <BsMortarboard className='w-[15px] h-[15px] sm:w-[20px] sm:h-[20px] mt-[10px]' />
                    <div className='flex gap-[4px] flex-col'>
                        <p className='text-base sm:text-2xl text-center'>150+</p>
                        <p className='text-sm sm:text-base text-center'>دانشجو</p>
                    </div>
                </div>
                <div className='w-[154px] h-[64px] flex gap-[8px] justify-center'>
                    <IoBookOutline className='w-[15px] h-[15px] sm:w-[20px] sm:h-[20px] mt-[10px] ml-[-10px]' />
                    <div className='flex gap-[4px] flex-col'>
                        <p className='text-base sm:text-2xl text-center'>1000+</p>
                        <p className='text-sm sm:text-base text-center'>دوره آموزشی</p>
                    </div>
                </div>
                <div className='w-[157px] h-[64px] flex gap-[8px] justify-center'>
                    <SlClock className='w-[15px] h-[15px] sm:w-[20px] sm:h-[20px] mt-[10px] ml-[-10px]' />
                    <div className='flex gap-[4px] flex-col'>
                        <p className='text-base sm:text-2xl text-center'>5000+</p>
                        <p className='text-sm sm:text-base text-center'>دقیقه آموزشی</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CoursesStatistics;