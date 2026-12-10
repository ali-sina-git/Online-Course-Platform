import { Link } from "react-router-dom";

const CoursesCategory = () => {
    return (
        <div className='bg-[#003355] w-full h-[300px] lg:h-[171px] flex items-center flex-col mb-17 '>
            <p className='md:text-[24px] text-lg text-white mt-[26px] h-[36px] text-center'>دسته بندی دوره‌های مکین</p>
            <div className='flex justify-between w-[300px] sm:w-[400px] lg:w-[836px] lg:h-[144px] mt-[30px] flex-col lg:flex-row'>
                <div className="flex justify-between w-full lg:w-[380px] ">
                    <Link to={"/coding-courses-page"} className='md:w-[144px] md:h-[144px] w-30 h-30 rounded-[16px] bg-white flex flex-col items-center justify-center shadow-[0_6px_6px_rgba(0,0,0,0.25)]'>
                        <div className="flex flex-col items-center justify-center w-full h-full hover:bg-[#00000010] rounded-2xl">
                            <img src='/images/code.png' alt="" className='md:h-[67px] md:w-[97px] h-15 w-20' />
                            <p className='max-md:text-sm mt-[20px] font-semibold'>برنامه نویسی</p>
                        </div>
                    </Link>
                    <Link to={'/design-courses-page'} className='md:w-[144px] md:h-[144px] w-30 h-30 rounded-[16px] bg-white flex flex-col items-center justify-center shadow-[0_6px_6px_rgba(0,0,0,0.25)]'>
                        <div className="flex flex-col items-center justify-center w-full h-full hover:bg-[#00000010] rounded-2xl">
                            <img src='/images/design.png' alt="" className='md:h-[67px] md:w-[97px] h-15 w-20' />
                            <p className='max-md:text-sm mt-[20px] font-semibold'>طراحی و دیزاین</p>
                        </div>
                    </Link>
                </div>
                <div className="flex justify-between w-full lg:w-[380px] lg:mt-0 mt-5">
                    <Link to={'/business-courses-page'} className='md:w-[144px] md:h-[144px] w-30 h-30 rounded-[16px] bg-white flex flex-col items-center justify-center shadow-[0_6px_6px_rgba(0,0,0,0.25)]'>
                        <div className="flex flex-col items-center justify-center w-full h-full hover:bg-[#00000010] rounded-2xl">
                            <img src='/images/coin.png' alt="" className='md:h-[67px] md:w-[97px] h-15 w-20' />
                            <p className='max-md:text-sm mt-[20px] font-semibold'>کسب و کار</p>
                        </div>
                    </Link>
                    <Link to={'/technology-courses-page'} className='md:w-[144px] md:h-[144px] w-30 h-30 rounded-[16px] bg-white flex flex-col items-center justify-center shadow-[0_6px_6px_rgba(0,0,0,0.25)]'>
                        <div className="flex flex-col items-center justify-center w-full h-full hover:bg-[#00000010] rounded-2xl">
                            <img src='/images/rocket.png' alt="" className='md:h-[67px] md:w-[97px] h-15 w-20' />
                            <p className='max-md:text-sm mt-[20px] font-semibold'>فناوری</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default CoursesCategory;