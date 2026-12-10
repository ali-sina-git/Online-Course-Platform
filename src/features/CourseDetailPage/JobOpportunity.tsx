const JobOpportunity = () => {
    return (
        <div className="w-full flex items-center justify-center mt-10">
            <div className="w-[90%]">
                <h2 className='flex gap-4 h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    فرصت‌های شغلی پس از دوره
                </h2>
                <div className="w-full flex items-center justify-between flex-col md:flex-row mt-20 md:gap-0 gap-15">
                    <div className="bg-primary-99 w-full md:w-[32%] h-[140px] md:h-[180px] rounded-2xl shadow-md flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-md rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/prototype2.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p>طراح رابط کاربری (UI Designer)</p>
                        </div>
                    </div>
                    <div className="bg-primary-99 w-full md:w-[32%] h-[140px] md:h-[180px] rounded-2xl shadow-md flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-md rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/prototype.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p>طراح تجربه کاربری (UX Designer)</p>
                        </div>
                    </div>
                    <div className="bg-primary-99 w-full md:w-[32%] h-[140px] md:h-[180px] rounded-2xl shadow-md flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-md rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/presentation.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p>فریلنسر طراحی UI و UX</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JobOpportunity;
