import { SlClock } from "react-icons/sl";
import { IoBookOutline } from "react-icons/io5";
import { BsMortarboard } from "react-icons/bs";

const Statistics = () => {
    return (
        <div className="w-full flex justify-center items-center mt-25 lg:-mt-25 relative mb-15">
            <div className="w-[90%] flex justify-center items-center absolute z-4">
                <div className='lg:w-[872px] md:w-[700px] sm:w-[500px] w-full h-28 bg-primary-95 rounded-2xl shadow-md hover:shadow-lg flex justify-center items-center'>
                    <div className='flex justify-around sm:justify-between w-[776px] h-16'>
                        <div className='sm:w-[164px] h-16 flex gap-2 justify-center'>
                            <BsMortarboard className='sm:w-5 w-[15px] sm:h-5 h-[15px] mt-2.5' />
                            <div className='flex gap-1 flex-col'>
                                <p className='sm:text-[24px] text-lg text-center'>150+</p>
                                <p className='sm:text-[16px] text-sm text-center'>دانشجو</p>
                            </div>
                        </div>
                        <div className='sm:w-[154px] h-16 flex gap-2 justify-center'>
                            <IoBookOutline className='sm:w-5 w-[15px] sm:h-5 h-[15px] mt-2.5 -ml-2.5' />
                            <div className='flex gap-1 flex-col'>
                                <p className='sm:text-[24px] text-lg text-center'>1000+</p>
                                <p className='sm:text-[16px] text-sm text-center'>دوره آموزشی</p>
                            </div>
                        </div>
                        <div className='sm:w-[157px] h-16 flex gap-2 justify-center'>
                            <SlClock className='sm:w-5 w-[15px] sm:h-5 h-[15px] mt-2.5 -ml-2.5' />
                            <div className='flex gap-1 flex-col'>
                                <p className='sm:text-[24px] text-lg text-center'>5000+</p>
                                <p className='sm:text-[16px] text-sm text-center'>دقیقه آموزشی</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Statistics;