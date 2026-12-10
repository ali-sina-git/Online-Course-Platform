import { CiStar } from "react-icons/ci";
import { BsPeople } from "react-icons/bs";
import { IoBookOutline } from "react-icons/io5";

const BigCoursesCard = (popularCoursesList) => {
    return (
        <div className='w-[32%] h-[526px] flex gap-[8px] flex-col items-center'>
            <div className='flex-col w-full h-[526px] bg-white flex items-center rounded-[15px] shadow-xs shadow-black'>
                <img src={popularCoursesList.courseImgSrc} alt="" className='w-[320px] h-[320px] mt-[-30px]' />
                <div className='w-[320px] h-[109px] flex flex-col gap-[16px] mt-5'>
                    <p>{popularCoursesList.courseName}</p>
                    <p className='text-[#73737E]'>{popularCoursesList.courseTeacher}</p>
                    <div className='h-[32px] flex rounded-[8px] bg-[#E4F2FF] justify-center items-center'>
                        <div className='w-[231px] h-[32px] flex justify-between items-center text-[13px] text-[#575765]'>
                            <p className='flex gap-[4px]'>
                                <BsPeople className='w-[18px] h-[18px]' />
                                دانشجو
                            </p>
                            <p className='flex gap-[4px]'>
                                <IoBookOutline className='w-[18px] h-[18px]' />
                                فصل
                            </p>
                            <p className='flex gap-[4px]'>
                                <CiStar className='w-[18px] h-[18px]' />
                                {popularCoursesList.courseScore}
                            </p>
                        </div>
                    </div>
                    <div className='flex justify-between text-[16px] w-[230px] mt-10'>
                        <p>قیمت:</p>
                        <p>{popularCoursesList.coursePrice} تومان</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BigCoursesCard;