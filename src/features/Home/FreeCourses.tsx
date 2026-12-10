import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import FilterBar from '../../components/FilterBar';
import CoursesCard from '../../components/CourseCard';
import { useState } from 'react';
import "swiper/css/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';
import { Navigation } from 'swiper/modules';

const FreeCourses = () => {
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
            { id: 1, courseName: 'تسلط بر HTML & CSS در پروژه', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 2, courseName: 'طراحی رابط کاربری حرفه‌ای با Figma', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 3, courseName: 'بازاریابی دیجیتال و رشد برند شخصی', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 4, courseName: 'یادگیری سریع AI و ChatGPT', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            { id: 5, courseName: 'طراحی تجربه کاربر در محصولات تجاری', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        ]
    )

    return (
        <div className='flex flex-col gap-4'>
            <div className='w-full justify-center items-center flex'>
                <div className='w-[90%]'>
                    <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center'>
                        <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                        دوره‌های رایگان مــکیــن
                    </h2>
                    <FilterBar setFilterCoursesList={setFilterCoursesList} link='/free-courses-page' />
                </div>
            </div>
            <div className='xl:mr-[5%] mr-0'>
                {filterCoursesList == null ?
                    <Swiper
                        className=''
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
                            nextEl: '.next-btn-fc',
                            prevEl: '.perv-btn-fc',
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
                <div className='w-[84px] h-10 flex gap-1'>
                    <Button className='perv-btn-fc w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30 '>
                        <IoIosArrowForward />
                    </Button>
                    <Button className='next-btn-fc w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30 '>
                        <IoIosArrowBack />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default FreeCourses;