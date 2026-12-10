import { IoIosArrowBack } from "react-icons/io";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const StartMakeen = () => {
    return (
        <div className='w-full h-[120px] justify-center xl:justify-start items-center gap-6 xl:gap-0 flex bg-[#003355] relative mt-10'>
            <p className='text-white mr-[5%] xl:mr-[130px]'>با <span className='text-[#E85E26]'>مــکیــن </span> ، یه قدم تا شغل رویایی‌ات فاصله داری! تو فقط شروع کن</p>
            <Link to={'/courses-category-page'} className="xl:mr-[120px] ml-[5%] xl:ml-0 ">
                <Button className='w-[143px] h-[40px] bg-[#E85E26] hover:bg-[#E85E26]/[.85] rounded-[8px] flex items-center justify-center text-white gap-[8px]'>
                    مشاهده دوره‌ها
                    <IoIosArrowBack />
                </Button>
            </Link>
            <div className='absolute w-[110px] flex flex-col gap-[20px] right-[0] bottom-[0px] mr-[5px] mb-[5px] hidden md:flex'>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
            </div>
            <div className='absolute w-[70px] flex flex-col gap-[20px] left-[0] top-[0px] mt-[5px] ml-[5px] hidden md:flex'>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.8] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
            </div>
            <img src='/images/handsome_blue.png' alt="" className='h-[184px] w-[140px] absolute z-[3] bottom-[0px] left-[305px] xl:flex hidden ' />
            <img src='/images/handsome_man_student.png' alt="" className='h-[184px] w-[140px] absolute z-[3] bottom-[0px] left-[139px] xl:flex hidden ' />
        </div>
    )
}

export default StartMakeen;