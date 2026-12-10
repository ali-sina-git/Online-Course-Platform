import { RiTelegram2Line } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa";

const MakinBackup = () => {
    return (
        <div className="flex justify-center items-center w-full mb-8">
            <div className="w-[90%] md:h-[194px] bg-[#003355] rounded-[16px] flex flex-col items-center">
                <div className="h-[82px] flex flex-col gap-[36px] items-center w-full mt-10">
                    <div className="flex justify-between items-center w-[90%] sm:w-[550px] md:w-[620px] lg:w-[720px] ">
                        <div className='flex gap-[2px] ml-1'>
                            <img src='/images/Vector.png' alt="" className='md:w-[13px] md:h-[24px] w-[10px] h-[20px]' />
                            <img src='/images/Vector.png' alt="" className='md:w-[13px] md:h-[24px] w-[10px] h-[20px]' />
                        </div>
                        <p className="sm:text-[18px] text-sm text-white text-center">پشتیبانی سریع و همیشگی مکین برای همراهی در تمامی مراحل یادگیری</p>
                        <div className='flex gap-[2px]'>
                            <img src='/images/Vector2.png' alt="" className='md:w-[13px] md:h-[24px] w-[10px] h-[20px]' />
                            <img src='/images/Vector2.png' alt="" className='md:w-[13px] md:h-[24px] w-[10px] h-[20px]' />
                        </div>
                    </div>
                    <div>
                        <p className="text-xs sm:text-[16px] text-white text-center">«تیم پشتیبانی مکین همیشه همراه شماست. در هر مرحله از یادگیری می‌توانید روی ما حساب کنید؛ از راهنمایی برای انتخاب دوره‌ها تا پاسخ به سوالات فنی.»</p>
                    </div>
                </div>
                <div>
                    <div className='mt-14 -mb-5 md:-mb-0 md:mt-[40px] h-[64px] bg-[#E4F2FF] w-[270px] sm:w-[420px] flex justify-around rounded-[16px] items-center'>
                        <RiTelegram2Line className='w-[24px] h-[24px]' />
                        <FaInstagram className='w-[24px] h-[24px]' />
                        <FaWhatsapp className='w-[24px] h-[24px]' />
                        <FaRegEnvelope className='w-[24px] h-[24px]' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MakinBackup;