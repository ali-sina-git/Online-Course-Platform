import { CiStar } from "react-icons/ci";
import { BsPeople } from "react-icons/bs";
import { IoBookOutline } from "react-icons/io5";
import { Button } from "./ui/button";
import { RiShoppingCartLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CiHeart } from "react-icons/ci";
import { useState } from "react";
interface popularListValue {
    courseImgSrc : string;
    courseName : string;
    courseTeacher : string;
    courseScore : number;
    coursePrice : string;
}

const CoursesCard = (popularCoursesList  : popularListValue) => {
    const [like, setLike] = useState(false);

    return (
        <div className="w-[312px] h-[437px] flex justify-center flex-col">
            <div className="bg-white w-full h-[342px] flex items-center mt-[35px] flex-col rounded-t-2xl rounded-l-2xl rounded-bl-[30px] relative gap-1">
                <Link to={'/course-detail-page'} >
                    <img src={popularCoursesList.courseImgSrc} alt="" className='w-[264px] hover:opacity-70 duration-400 h-[248px] mt-[-35px] rounded-2xl' />
                </Link>
                {like ?
                    <button onClick={() => { setLike(false) }} className="absolute right-9 -top-5 text-red-500 z-2">
                        <CiHeart className="w-5 h-5" />
                    </button>
                    :
                    <button onClick={() => { setLike(true) }} className="absolute right-9 -top-5 text-white z-2">
                        <CiHeart className="w-5 h-5" />
                    </button>
                }
                <div className="">
                    <div className='w-[264px] h-[109px] flex flex-col gap-[16px] mt-1'>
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
                    </div>
                </div>
            </div>
            <div className="w-full flex ">
                <div className="h-[58px] w-[274px] bg-white rounded-b-2xl rounded-bl-[30px] flex justify-center items-center ">
                    <div className='flex justify-between text-[16px] w-[184px]'>
                        <p>قیمت:</p>
                        <p>{popularCoursesList.coursePrice} تومان</p>
                    </div>
                </div>
                <div className="bg-[#FAFAFA] w-[58px] h-[58px] -mt-1 -mr-1 rounded-xl flex justify-end items-end">
                    <Button
                        className="h-[48px] w-[48px] bg-[#E85E26] rounded-2xl text-white"
                        variant="outline"
                        onClick={() =>
                            toast("Event has been created", {
                                description: "Sunday, December 03, 2023 at 9:00 AM",
                                action: {
                                    label: "Undo",
                                    onClick: () => console.log("Undo"),
                                },
                            })
                        }
                    >
                        <RiShoppingCartLine className="w-[24px] h-[24px] " />
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default CoursesCard;