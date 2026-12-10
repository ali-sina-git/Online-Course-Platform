import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import StudentSampleWorkCard from '@/components/StudentSampleWorkCard';
import { Navigation } from 'swiper/modules';
import "swiper/css/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';

const SampleWorks = () => {
    const samplWorkList = [
        { id: 1, studentName: 'نام دانشجو', sampleImgSrc: '/images/mobile1.png', sampleScore: 4.6, sampleCategory: 'دسته‌بندی دوره' },
        { id: 2, studentName: 'نام دانشجو', sampleImgSrc: '/images/mobile2.png', sampleScore: 4.6, sampleCategory: 'دسته‌بندی دوره' },
        { id: 3, studentName: 'نام دانشجو', sampleImgSrc: '/images/mobile3.png', sampleScore: 4.6, sampleCategory: 'دسته‌بندی دوره' },
        { id: 4, studentName: 'نام دانشجو', sampleImgSrc: '/images/mobile4.png', sampleScore: 4.6, sampleCategory: 'دسته‌بندی دوره' },
        { id: 5, studentName: 'نام دانشجو', sampleImgSrc: '/images/mobile2.png', sampleScore: 4.6, sampleCategory: 'دسته‌بندی دوره' },
    ]

    return (
        <div className='w-full h-[332px] bg-[#E4F2FF] mt-[80px] flex flex-col items-center relative mb-50'>
            <div className='absolute w-[70px] h-[110px] flex flex-col gap-[20px] right-[0] bottom-[0] mr-[5px]'>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
            </div>
            <div className='absolute w-[70px] h-[110px] flex flex-col gap-[20px] left-[0] top-[0]  ml-[5px]'>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
                <div className='flex justify-between'>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                    <div className='bg-[#E85E26]/[.3] w-[6.957500457763672px] h-[6.957500457763672px] rounded-[50%]'></div>
                </div>
            </div>
            <p className='text-[22px] mt-[26px] lg:w-[836px] h-[36px] text-center'>گالری نمونه کارهای دانشجویان مکین</p>
            <div className='absolute left-[390px] rotate-[91.99deg] w-[100.22px] h-[140.03px] text-[#E85E26] top-[5px]'>
                <img src='/images/Elements.png' alt="Element" className='' />
            </div>
            <div className='w-full mt-3'>
                <div className='md:mr-[5%] mr-0'>
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            nextEl: '.next-btn-ssw',
                            prevEl: '.perv-btn-ssw',
                        }}
                        breakpoints={{
                            720: { slidesPerView: 2 },
                            1000: { slidesPerView: 3 },
                            1350: { slidesPerView: 4 }
                        }}
                        className='mt-[50px] h-[360px]'
                        spaceBetween={10}
                        slidesPerView={1}
                        onSlideChange={() => console.log('slide change')}
                        onSwiper={(swiper) => console.log(swiper)}
                    >
                        {samplWorkList.map((sampleItem, index) => (
                            <SwiperSlide key={index} >
                                <div className='flex justify-center items-center w-full'>
                                    <StudentSampleWorkCard
                                        sampleImgSrc={sampleItem.sampleImgSrc}
                                        studentName={sampleItem.studentName}
                                        sampleScore={sampleItem.sampleScore}
                                        sampleCategory={sampleItem.sampleCategory}
                                    />
                                </div>
                            </SwiperSlide>

                        ))}
                    </Swiper>
                </div>
                <div className='flex justify-center items-center flex-col w-full'>
                    <div className='w-[84px] h-[40px] flex gap-[4px] mt-[30px]'>
                        <Button className='perv-btn-ssw w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                            <IoIosArrowForward />
                        </Button>
                        <Button className='next-btn-ssw w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                            <IoIosArrowBack />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SampleWorks;