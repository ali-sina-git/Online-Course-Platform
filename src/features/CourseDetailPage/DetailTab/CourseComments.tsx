import { CiStar } from "react-icons/ci";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import "swiper/css/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';

const CourseComments = () => {
    const userId = [
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 }
    ]

    return (
        <div className='mt-20 flex justify-center'>
            <div className='w-[90%] relative'>
                <h2 className='flex gap-[16px] lg:w-[423px] h-[48px] text-[18px] font-semibold items-center'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    نظرات کاربران مــکیــن
                </h2>
                <p className='text-[#575765] text-[16px] mt-[50px]'>نگاهی به نظرات کاربران مکین بیاندازیم.</p>
                <div className='absolute top-[50px] left-[780px] hidden lg:flex'>
                    <img src='/images/Elements.png' alt="" className='rotate-[-229.29deg] w-[100px] h-[80px] text-[#E85E26]' />
                </div>
                <div className='flex justify-between mt-[40px] lg:flex-row flex-col'>
                    <div className='w-full lg:w-[34%] flex flex-col justify-between gap-5 lg:h-[256px]'>
                        <div className='flex justify-between items-cnter'>
                            <img src='/images/christina2.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15 rounded-[100px]' />
                            <img src='/images/man2.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15 rounded-[100px]' />
                            <img src='/images/christina1.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15 rounded-[100px]' />
                        </div>
                        <div className='flex justify-between items-cnter'>
                            <img src='/images/man1.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15' />
                            <img src='/images/man3.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15' />
                            <img src='/images/christina2.png' alt="" className='md:h-[80px] md:w-[80px] h-15 w-15 rounded-[100px]' />
                        </div>
                    </div>
                    <div className="w-full lg:w-[64%] flex-col flex mt-6 lg:mt-0">
                        <div>
                            <Swiper
                                modules={[Navigation]}
                                navigation={{
                                    nextEl: '.next-btn-cc',
                                    prevEl: '.perv-btn-cc',
                                }}
                                className="lg:h-[260px]"
                                spaceBetween={10}
                                slidesPerView={1}
                                onSwiper={(swiper) => console.log(swiper)}
                                onSlideChange={() => console.log('slide change')}
                            >
                                {userId.map(userItem => {
                                    return (
                                        <SwiperSlide key={userItem.id}>
                                            <div className=" flex flex-col justify-center items-center w-full">
                                                <div className='md:h-[206px] w-[98%] bg-white rounded-t-[16px] lg:rounded-br-[0px] rounded-br-2xl rounded-bl-[16px] shadow-[0_6px_6px_rgba(0,0,0,0.25)] flex justify-center'>
                                                    <div className='w-[95%] flex mt-[25px] gap-[15px]'>
                                                        <div>
                                                            <img src='/images/man4.jpg' alt="" className='md:h-[72px] md:w-[72px] h-15 w-15 rounded-[100px]' />
                                                        </div>
                                                        <div className='w-[90%]'>
                                                            <div className='h-[72px] flex items-center justify-between'>
                                                                <p className='text-[18px] font-bold'>نام کاربر</p>
                                                                <p className='flex gap-[4px] text-[#1C1C22] text-[15px]'><CiStar className='w-[24px] h-[24px]' />4.6</p>
                                                            </div>
                                                            <p className='text-[#575765] text-[15px] text-justify md:mb-0 mb-4'>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="h-[50px] w-[98%] flex justify-between items-end">
                                                    <div className="hidden lg:flex lg:w-[85%] h-[50px] rounded-b-[16px] bg-white shadow-[0_6px_6px_rgba(0,0,0,0.25)] ">

                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    )
                                })}
                            </Swiper>
                        </div>
                        <div className="w-full lg:w-[110px] h-[50px] lg:absolute left-0 bottom-0 z-[2] -mt-10 lg:-mt-0 ">
                            <div className='flex lg:items-end flex-col w-full h-full lg:justify-end items-center justify-center '>
                                <div className='w-[84px] h-[40px] flex gap-[4px] lg:ml-1 lg:mb-1'>
                                    <Button className='perv-btn-cc w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                                        <IoIosArrowForward />
                                    </Button>
                                    <Button className='next-btn-cc w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                                        <IoIosArrowBack />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseComments;