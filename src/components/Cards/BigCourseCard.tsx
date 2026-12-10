import { CiStar } from "react-icons/ci";
import { BsPeople } from "react-icons/bs";
import { IoBookOutline } from "react-icons/io5";
import { Button } from "../ui/button";
import { RiShoppingCartLine } from "react-icons/ri";
import { Link } from "react-router-dom";
interface popularListValue {
    courseImgSrc : string;
    courseName : string;
    courseTeacher : string;
    courseScore : number;
    coursePrice : string;
}

const BigCoursesCard = (popularCoursesList : popularListValue) => {
    return (
        <div className="w-[300px] sm:w-[345.5px] xl:w-[395px] h-[440px] sm:h-[460px] lg:h-[526px] flex justify-center flex-col">
            <div className="bg-white w-full h-[350px] sm:h-[370px] md:h-[450px] flex items-center mt-[35px] flex-col rounded-t-2xl rounded-l-2xl rounded-bl-[30px]">
                <Link to={'/course-detail-page'} >
                    <img src={popularCoursesList.courseImgSrc} alt="" className='w-[240px] sm:w-[250px] md:w-[280px] lg:w-[300px] xl:w-[320px] h-[240px] sm:h-[250px] md:w-[280px] lg:h-[300px] xl:h-[320px] -mt-[30px] rounded-2xl ' />
                </Link>
                <div className="">
                    <div className='w-[240px] sm:w-[250px] md:w-[280px] lg:w-[300px] xl:w-[320px] h-[109px] flex flex-col gap-[16px] mt-3'>
                        <p>{popularCoursesList.courseName}</p>
                        <p className='text-[#73737E]'>{popularCoursesList.courseTeacher}</p>
                        <div className='h-[32px] flex rounded-[8px] bg-[#E4F2FF] justify-center items-center'>
                            <div className='w-[90%] h-[48px] flex justify-between items-center text-[13px] text-[#575765]'>
                                <p className='flex gap-1'>
                                    <BsPeople className='w-[18px] h-[18px]' />
                                    دانشجو
                                </p>
                                <p className='flex gap-1'>
                                    <IoBookOutline className='w-[18px] h-[18px]' />
                                    فصل
                                </p>
                                <p className='flex gap-1'>
                                    <CiStar className='w-[18px] h-[18px]' />
                                    {popularCoursesList.courseScore}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex ">
                <div className="h-[58px] w-[250px] sm:w-[300px] md:w-[344px] bg-white rounded-b-2xl rounded-bl-[30px] flex justify-center items-center ">
                    <div className='flex justify-center items-center w-[190px] sm:w-[200px] md:w-[230px] lg:w-[250px] xl:w-[270px] h-[48px] bg-[#FFF9F7] rounded-2xl'>
                        <div className="w-[90%] flex justify-between items-center">
                            <p>قیمت:</p>
                            <p>{popularCoursesList.coursePrice} تومان</p>
                        </div>
                    </div>
                </div>
                <div className="bg-[#FAFAFA] w-[58px] h-[58px] -mt-1 -mr-1 rounded-xl flex justify-end items-end">
                    <Button className="h-[48px] w-[48px] bg-[#E85E26] rounded-2xl text-white">
                        <RiShoppingCartLine className="w-[24px] h-[24px] " />
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default BigCoursesCard;