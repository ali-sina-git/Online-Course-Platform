import CoursesStatistics from "../../components/CoursesStatistics";

const AboutMakin = () => {
    return (
        <div className="w-[90%] flex justify-between lg:flex-row flex-col lg:gap-0 gap-5 ">
            <div className="w-full lg:w-[49%] lg:h-[408px] flex flex-col justify-between">
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                    درباره مکین
                </h2>
                <div className="text-sm lg:mb-0 mb-5">
                    <p className="mt-10">
                        اکادمی مکین با هدف ارائه دوره‌های آموزشی آنلاین و با کیفیت، بستری را فراهم کرده است تا یادگیری برای همه آسان و قابل دسترس باشد. با بهره‌گیری از بهترین اساتید و محتوای به‌روز، مسیر رشد شما را هموار می‌کنیم.
                    </p>
                    <p className="mt-5">
                        در مکین، تمرکز ما بر یادگیری عملی و کاربردی است تا شما بتوانید مهارت‌های جدید را در کوتاه‌ترین زمان ممکن فرا گرفته و در کار خود به‌کار ببرید. از برنامه‌نویسی و طراحی وب گرفته تا دیجیتال مارکتینگ و مهارت‌های خلاقانه، هر دوره با دقت طراحی شده است تا تجربه‌ای مفید و اثرگذار برای شما رقم بزند.
                    </p>
                </div>
                <CoursesStatistics />
            </div>
            <div className="w-full lg:w-[49%] h-[200px] sm:h-[350px] md:h-[380px] lg:h-[408px]">
                <div>
                    <img src="/images/people.png" alt="" className="rounded-2xl shadow-lg w-full h-[200px] sm:h-[350px] md:h-[380px] lg:h-[408px] " />
                </div>
            </div>
        </div>
    )
}

export default AboutMakin;