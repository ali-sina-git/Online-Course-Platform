import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import FilterBar from '../../components/FilterBar';
import CoursesCard from '../../components/CourseCard';
import { useState } from 'react';
import { Navigation } from 'swiper/modules';
import "swiper/css/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';

const TechnologyCourses = () => {
    const [popularCoursesList, setPopularCoursesList] = useState(
        [
            { id: 1, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 2, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 3, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 4, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 5, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        ]
    )
    const [filterCoursesList, setFilterCoursesList] = useState(
        [
            { id: 1, courseName: 'شروع برنامه نویسی با JavaScript', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مینا رضایی' },
            { id: 2, courseName: 'اصول طراحی رابط کاربری مدرن', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'امیر نادری' },
            { id: 3, courseName: 'هوش مصنوعی برای همه', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'زهرا قهرمانی' },
            { id: 4, courseName: 'طراحی تجربه کاربری از ایده ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'محمد محمدی' },
            { id: 5, courseName: 'راه‌اندازی کسب‌وکار دیجیتال از صفر', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'سحر موسوی' },
        ]
    )

    return (
        <div className='w-full flex flex-col gap-4'>
            <div className='w-ful justify-center items-center flex'>
                <div className='w-[90%] flex flex-col gap-4'>
                    <h2 className='flex gap-[16px] w-[223px] h-[48px] text-[18px] font-semibold items-center'>
                        <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                        دوره‌های فناوری
                    </h2>
                    <FilterBar setFilterCoursesList={setFilterCoursesList} link='/technology-courses-page' />
                </div>
            </div>
            <div className='xl:mr-[5%] mr-0'>
                {filterCoursesList == null ?
                    <Swiper
                        className='mt-[50px]'
                        spaceBetween={10}
                        slidesPerView={4}
                        navigation
                        pagination={{ clickable: true }}
                        scrollbar={{ draggable: true }}
                        onSwiper={(swiper) => console.log(swiper)}
                        onSlideChange={() => console.log('slide change')}
                    >
                        {popularCoursesList.map((courseItem) => {
                            return (
                                <SwiperSlide>
                                    <CoursesCard
                                        key={courseItem.id}
                                        courseImgSrc={courseItem.courseImgSrc}
                                        courseName={courseItem.courseName}
                                        coursePrice={courseItem.coursePrice}
                                        courseScore={courseItem.courseScore}
                                        courseTeacher={courseItem.courseTeacher}
                                    />
                                </SwiperSlide>
                            )
                        })}
                    </Swiper> :
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            nextEl: '.next-btn-tc',
                            prevEl: '.perv-btn-tc',
                        }}
                        breakpoints={{
                            720: { slidesPerView: 2 },
                            1000: { slidesPerView: 3 },
                            1350: { slidesPerView: 4 }
                        }}
                        className=''
                        spaceBetween={10}
                        slidesPerView={1}
                        onSwiper={(swiper) => console.log(swiper)}
                        onSlideChange={() => console.log('slide change')}
                    >
                        {filterCoursesList.map((courseItem) => {
                            return (
                                <SwiperSlide>
                                    <div className='flex justify-center items-center w-full'>
                                        <CoursesCard
                                            key={courseItem.id}
                                            courseImgSrc={courseItem.courseImgSrc}
                                            courseName={courseItem.courseName}
                                            coursePrice={courseItem.coursePrice}
                                            courseScore={courseItem.courseScore}
                                            courseTeacher={courseItem.courseTeacher}
                                        />
                                    </div>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>}
            </div>
            <div className='flex justify-center items-center flex-col w-full'>
                <div className='w-[84px] h-[40px] flex gap-[4px]'>
                    <Button className='perv-btn-tc w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                        <IoIosArrowForward />
                    </Button>
                    <Button className='next-btn-tc w-[40px] h-[40px] bg-white rounded-[16px] flex justify-center items-center border-[#003355] border-[1px] text-[#003355]  '>
                        <IoIosArrowBack />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default TechnologyCourses;