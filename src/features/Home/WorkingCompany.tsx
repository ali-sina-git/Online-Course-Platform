import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';
import { Navigation } from 'swiper/modules';

const WorkingCompany = () => {
    const companyImg = [
        { img: '/images/digi_kala.png' },
        { img: '/images/blue_bank.png' },
        { img: '/images/digi_kala.png' },
        { img: '/images/snapp.png' },
        { img: '/images/tw.png' },
        { img: '/images/digi_kala.png' },
        { img: '/images/x.png' },
        { img: '/images/alibaba.png' },
    ]

    return (
        <div className='w-full justify-center items-center flex flex-col'>
            <div className='w-[90%]'>
                <h2 className='flex gap-4 md:w-[423px] h-12 text-[18px] font-semibold items-center'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    شرکت‌هایی که مکینی‌ها در آن مشغول‌اند
                </h2>
            </div>
            <div className='w-full'>
                <div className='mr-[5%]'>
                    <Swiper
                        modules={[Navigation]}
                        className='h-[120px]'
                        navigation={{
                            nextEl: '.next-btn-wc',
                            prevEl: '.perv-btn-wc',
                        }}
                        spaceBetween={10}
                        slidesPerView={2}
                        onSlideChange={() => console.log('slide change')}
                        onSwiper={(swiper) => console.log(swiper)}
                        breakpoints={{
                            500: { slidesPerView: 3 },
                            720: { slidesPerView: 4 },
                            1000: { slidesPerView: 5 },
                            1350: { slidesPerView: 7 }
                        }}
                    >
                        {companyImg.map(companyItem => {
                            return (
                                <SwiperSlide>
                                    <div className='w-28 h-28 bg-primary-99 rounded-[100px] shadow-md hover:shadow-lg flex items-center justify-center mr-0.5'>
                                        <img src={companyItem.img} alt="" className='w-[90px] hover:w-[85px] h-[90px] hover:h-[85px]' />
                                    </div>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>
                </div>
                <div className='flex justify-center items-center flex-col w-full'>
                    <div className='w-[84px] h-10 flex gap-1 '>
                        <Button className='perv-btn-wc w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30  '>
                            <IoIosArrowForward />
                        </Button>
                        <Button className='next-btn-wc w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30  '>
                            <IoIosArrowBack />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WorkingCompany;