import { Button } from "@/components/ui/button";
import NextPageSection from "@/components/NextPageSection";
import { Progress } from "@/components/ui/progress"

const BoughtCourses = () => {
    const courses = [
        { courseName: 'طراحی تجربه کاربری از پایه تا پیشرفته', teacher: 'سحر رضایی', progress: 50, img: '/images/filter_pictures/cheap.png' },
        { courseName: 'مدیریت مالی برای استارتاپ‌ها', teacher: 'امیرحسین نادری', progress: 50, img: '/images/filter_pictures/cheap.png' },
        { courseName: 'طراحی سیستم‌ها و کامپوننت‌های حرفه‌ای', teacher: 'مریم محمدی', progress: 50, img: '/images/filter_pictures/cheap.png' },
        { courseName: 'صفر تا صد یادگیری پایتون', teacher: 'مینا احمدی', progress: 50, img: '/images/filter_pictures/cheap.png' },
    ]

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="w-full">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    دوره‌های خریداری شده
                </h2>
            </div>
            <div className="flex flex-col gap-13">
                <div className="text-primary-30 flex gap-2 overflow-x-auto">
                    <Button className="bg-white">شروع نشده</Button>
                    <Button className="bg-white">درحال یادگیری</Button>
                    <Button className="bg-white">تکمیل شده</Button>
                    <Button className="bg-white">برنامه نویسی</Button>
                    <Button className="bg-white">طراحی و دیزاین</Button>
                    <Button className="bg-white">کسب و کار</Button>
                    <Button className="bg-white">فناوری</Button>
                </div>
                <div className="flex flex-wrap lg:justify-between lg:gap-0 gap-3 justify-center">
                    {courses.map(courseItem => {
                        return (
                            <div className="w-[410px] h-[400px] bg-white shadow-md rounded-2xl flex items-center mb-14 gap-4 flex-col text-right ">
                                <img src={courseItem.img} alt="" className="rounded-2xl w-[352px] h-[222px] -mt-10 " />
                                <p className="w-[352px]">{courseItem.courseName}</p>
                                <p className="w-[352px]">{courseItem.teacher}</p>
                                <div className="w-[352px] bg-complementary-99 h-10 rounded-2xl flex items-center justify-center ">
                                    <div className="w-[90%] flex items-center justify-between">
                                        <p className="text-neutral-40 flex gap-2 text-[15px] ">
                                            :میزان پیشرفت
                                            <p>%{courseItem.progress}</p>
                                        </p>
                                        <div className="border-primary-30 border p-0.5 rounded-2xl flex ">
                                            <Progress value={courseItem.progress} className="w-40 border-primary-30" />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex w-[352px] justify-between ">
                                    <Button className="bg-primary-30 text-white w-[170px] h-12">
                                        مشاهده دوره
                                    </Button>
                                    <Button className="border border-primary-30 text-primary-30 w-[170px] h-12 ">
                                        ثبت نظر
                                    </Button>
                                </div>
                            </div>
                        )
                    })}
                    <div style={{ direction: 'rtl' }} className="w-full -mt-9" >
                        <NextPageSection />
                    </div>
                </div>
            </div>
            {/* <div className="w-full justify-between flex mt-8 flex-row-reverse">
                <div className="w-full flex justify-center items-center h-[550px] ">
                    <div className="w-[240px] h-[320px] flex flex-col gap-8 items-center ">
                        <div className="bg-[#FAFCFF] rounded-[100px] w-[176px] h-[176px] shadow-lg flex justify-center items-center ">
                            <img src="/images/shopping_cart.png" alt="" />
                        </div>
                        <div className="flex gap-6 flex-col items-center">
                            <p>
                                .شما هنوز دوره‌ای را خریداری نکرده‌اید
                            </p>
                            <Button className="w-[119px] h-[48px] rounded-2xl bg-[#003355] text-white">
                                مشاهده دوره‌ها
                            </Button>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default BoughtCourses;