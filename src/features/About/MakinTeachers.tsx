import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import CircleCard from '@/components/CircleCard';
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';
import { Navigation } from 'swiper/modules';

const MakinTeachers = () => {
    const cardImg = [
        { img: '/images/teacher_pictures/teacher1.png' },
        { img: '/images/teacher_pictures/teacher2.png' },
        { img: '/images/teacher_pictures/teacher3.png' },
        { img: '/images/teacher_pictures/teacher4.png' },
        { img: '/images/teacher_pictures/teacher2.png' },
        { img: '/images/teacher_pictures/teacher3.png' },
    ]

    return (
        <div className="w-full flex flex-col gap-4">
            <div className="w-full flex items-center justify-center">
                <div className="w-[90%]">
                    <h2 className='flex gap-4 w-[223px] h-12 font-semibold items-center text-2xl'>
                        <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                        مدرسین مکین
                    </h2>
                </div>
            </div>
            <div className='mr-[5%]'>
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        nextEl: '.next-btn-mt',
                        prevEl: '.perv-btn-mt',
                    }}
                    className='h-45'
                    spaceBetween={10}
                    slidesPerView={1}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                    breakpoints={{
                        400: { slidesPerView: 2 },
                        600: { slidesPerView: 3 },
                        720: { slidesPerView: 4 },
                        1000: { slidesPerView: 5 }
                    }}
                >
                    {cardImg.map(cardItems => {
                        return (
                            <SwiperSlide className='mr-px'>
                                <CircleCard cardImg={cardItems.img} />
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
            <div className='flex justify-center items-center flex-col w-full'>
                <div className='w-[84px] h-10 flex gap-1'>
                    <Button className='perv-btn-mt w-10 h-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30  '>
                        <IoIosArrowForward />
                    </Button>
                    <Button className='next-btn-mt w-10 h-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30  '>
                        <IoIosArrowBack />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default MakinTeachers;