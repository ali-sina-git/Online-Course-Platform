const Certificate = () => {
    return (
        <div className="w-full h-[260px] sm:h-[210px] bg-primary-30 flex justify-center items-center mt-35 mb-30 ">
            <div className="w-[90%] flex justify-between items-center">
                <div className="w-full lg:w-[54%] flex flex-col gap-6 text-white ">
                    <p className="text-lg">عنوان گواهینامه</p>
                    <p className="text-[15px]">پس از گذراندن موفق دوره و تکمیل پروژه نهایی، گواهینامه معتبر مکین به شرکت‌کنندگان اعطا می‌شود. این گواهینامه نشان‌دهنده تسلط شما بر اصول طراحی رابط کاربری، کار با ابزار Figma و درک فرآیند طراحی حرفه‌ای است و می‌تواند به عنوان یک امتیاز مهم در رزومه، پروفایل لینکدین و مسیر شغلی شما مورد استفاده قرار گیرد.</p>
                </div>
                <div className="w-[45%] hidden lg:flex">
                    <img src="/images/certificate.png" alt="certificate" className="w-full h-[400px] shadow-lg " />
                </div>
            </div>
        </div>
    )
}

export default Certificate;
