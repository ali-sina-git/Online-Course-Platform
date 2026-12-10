import { RiTelegram2Line } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="w-full lg:h-[546px] bg-[#003355] mt-8 pb-20 flex justify-center items-center">
            <div className="w-[90%] flex flex-col gap-[24px] mt-15 lg:mt-0">
                <div className="text-white flex justify-between gap-4 md:gap-4 items-start md:items-end flex-col md:flex-row">
                    <div className="flex flex-col gap-[8px]">
                        <p className="sm:text-[22px] text-lg">عضویت در خبرنامه مــکیــن</p>
                        <p className="text-xs sm:text-[16px]">با عضویت در خبرنامه مکین از آخرین تخفیف‌ها با خبر شوید.</p>
                    </div>
                    <div className="flex gap-[8px] flex-wrap">
                        <input type="text" placeholder="ایمیل خودرا وارد کنید" className="w-[260px] pr-[20px] h-[40px] rounded-[16px] bg-white text-[16px] text-[#003355]" />
                        <Button className="rounded-[16px] w-[77px] h-[40px] bg-[#E85E26] hover:bg-[#E85E26AA] text-[14px]">عضویت</Button>
                    </div>
                </div>
                <div className="bg-[#FFF9F7] w-full py-6 lg:py-0 lg:h-[256px] rounded-[24px] flex justify-center items-center ">
                    <div className="flex justify-between w-[90%] flex-col lg:flex-row gap-5 lg:gap-0 ">
                        <div className="w-full lg:w-[30%]">
                            <div>
                                <div className='flex'>
                                    <div className='flex w-[100px] gap-[8px] items-center justify-right'>
                                        <img src='/images/makinLogo.png' alt="makin logo" className='w-[34px] h-[34px]' />
                                        <h1 className='text-base'>مــکیــن</h1>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-[30px] text-[16px] text-[#575765]">در مکین یادگیری فقط یک انتخاب نیست، بلکه مسیری است برای رسیدن به موفقیت. با ترکیب آموزش آنلاین، مشاوره اختصاصی و پشتیبانی مستمر، ما همراه شما در مسیر یادگیری و پیشرفت هستیم.</p>
                        </div>
                        <div className="w-full lg:w-[16%] h-[208px] flex flex-col justify-between">
                            <Link to={'/courses-category-page'} className='hover:text-[#575765] flex gap-[16px] w-[223px] h-[48px] text-[16px] font-semibold items-center text-[#1C1C22]'>
                                <div className='w-[4px] h-[24px] rounded-[100px] bg-[#E85E26]'></div>
                                دوره‌های آموزشی
                            </Link>
                            <Link to={'/free-courses-page'} className='hover:text-[#575765] flex gap-[16px] w-[223px] h-[48px] text-[16px] font-semibold items-center text-[#1C1C22]'>
                                <div className='w-[4px] h-[24px] rounded-[100px] bg-[#E85E26]'></div>
                                آموزش رایگان
                            </Link>
                            <Link to={'/articles-page'} className='hover:text-[#575765] flex gap-[16px] w-[223px] h-[48px] text-[16px] font-semibold items-center text-[#1C1C22]'>
                                <div className='w-[4px] h-[24px] rounded-[100px] bg-[#E85E26]'></div>
                                مقالات
                            </Link>
                            <Link to={'/popular-courses-page'} className='hover:text-[#575765] flex gap-[16px] w-[223px] h-[48px] text-[16px] font-semibold items-center text-[#1C1C22]'>
                                <div className='w-[4px] h-[24px] rounded-[100px] bg-[#E85E26]'></div>
                                دوره‌های پرطرفدار
                            </Link>
                            <Link to={'/about-page'} className='hover:text-[#575765] flex gap-[16px] w-[223px] h-[48px] text-[16px] font-semibold items-center text-[#1C1C22]'>
                                <div className='w-[4px] h-[24px] rounded-[100px] bg-[#E85E26]'></div>
                                درباره مکین
                            </Link>
                        </div>
                        <div className="w-full lg:w-[45%] flex flex-col justify-between h-[208px]">
                            <div className="bg-[#F4F4FA] h-[56px] rounded-[16px] w-full flex items-center">
                                <p className="text-[16px] text-[#575765] mr-[10px]">آدرس: تهران، اتوبان رسالت، بین خیابان مدائن و میدان 23، پلاک 520 </p>
                            </div>
                            <div className="bg-[#F4F4FA] h-[56px] rounded-[16px] w-full flex items-center">
                                <p className="text-[16px] text-[#575765] mr-[10px]">شماره تماس: 02177188185</p>
                            </div>
                            <div className="bg-[#F4F4FA] h-[56px] rounded-[16px] w-full flex items-center">
                                <p className="text-base text-[#575765] mr-[10px]">روز های کاری: شنبه تا پنج شنبه</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-[#FFF9F7] md:h-[96px] w-full rounded-[24px] flex justify-center items-center">
                    <div className="flex justify-between w-[90%] items-center flex-col md:flex-row gap-5 md:gap-0 mt-5 md:mt-0">
                        <div className="w-full md:w-[30%]">
                            <p className="text-sm text-[#575765]">تمامی حقوق این وبسایت متعلق به مــکیــن است</p>
                        </div>
                        <div className='w-full md:w-[30%] flex justify-around'>
                            <RiTelegram2Line className='w-[24px] h-[24px]' />
                            <FaInstagram className='w-[24px] h-[24px]' />
                            <FaWhatsapp className='w-[24px] h-[24px]' />
                            <FaRegEnvelope className='w-[24px] h-[24px]' />
                        </div>
                        <div className="w-full md:w-[30%] flex gap-[8px] md:justify-end justify-center">
                            <img src='/images/trust.png' alt="" className="w-[39px] h-[48px]" />
                            <img src='/images/business.png' alt="" className="w-[39px] h-[48px]" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;