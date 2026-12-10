import { Button } from "@/components/ui/button";
import NextPageSection from "@/components/NextPageSection";
import BigCoursesCard from "@/components/Cards/BigCourseCard";

const FavoriteCourses = () => {
    const courses = [
        { price: '1.870.000', courseName: 'طراحی تجربه کاربری از پایه تا پیشرفته', teacher: 'سحر رضایی', score: 5, img: '/images/filter_pictures/cheap.png' },
        { price: '1.870.000', courseName: 'مدیریت مالی برای استارتاپ‌ها', teacher: 'امیرحسین نادری', score: 5, img: '/images/filter_pictures/cheap.png' },
        { price: '1.870.000', courseName: 'طراحی سیستم‌ها و کامپوننت‌های حرفه‌ای', teacher: 'مریم محمدی', score: 5, img: '/images/filter_pictures/cheap.png' },
        { price: '1.870.000', courseName: 'صفر تا صد یادگیری پایتون', teacher: 'مینا احمدی', score: 5, img: '/images/filter_pictures/cheap.png' },
    ]

    return (
        <div className="flex flex-col gap-6">
            <div className="w-full flex">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    دوره‌های مورد علاقه
                </h2>
            </div>
            <div className="flex flex-col gap-5">
                <div className="text-[#003355] flex gap-2 overflow-x-auto">
                    <Button className="bg-white">شروع نشده</Button>
                    <Button className="bg-white">درحال یادگیری</Button>
                    <Button className="bg-white">تکمیل شده</Button>
                    <Button className="bg-white">برنامه نویسی</Button>
                    <Button className="bg-white">طراحی و دیزاین</Button>
                    <Button className="bg-white">کسب و کار</Button>
                    <Button className="bg-white">فناوری</Button>
                </div>
                <div className="flex flex-wrap justify-center xl:justify-between md:justify-start gap-4" dir="rtl">
                    {courses.map(courseItem => {
                        return (
                            <BigCoursesCard
                                courseImgSrc={courseItem.img}
                                courseName={courseItem.courseName}
                                courseScore={courseItem.score}
                                courseTeacher={courseItem.teacher}
                                coursePrice={courseItem.price}
                            />
                        )
                    })}
                    <div className="w-full" >
                        <NextPageSection />
                    </div>
                </div>
            </div>
            {/*<div className="w-full justify-between flex mt-8">
                <div className="w-full flex justify-center items-center h-[550px] ">
                    <div className="w-[416px] h-[320px] flex flex-col gap-8 items-center ">
                        <div className="bg-[#FAFCFF] rounded-[100px] w-[176px] h-[176px] shadow-lg flex justify-center items-center ">
                            <img src="/images/favorite.png" alt="" />
                        </div>
                        <div className="flex gap-6 flex-col items-center">
                            <p>
                                .شما هنوز هیچ دوره‌ای را به لیست مورد علاقه خود اضافه نکرده‌اید
                            </p>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default FavoriteCourses;