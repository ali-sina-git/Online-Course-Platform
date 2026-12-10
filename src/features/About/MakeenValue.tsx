const MakeenValue = () => {
    return (
        <div className="w-full flex items-center justify-center">
            <div className="w-[90%] flex flex-col gap-12">
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    ارزش‌های مکین
                </h2>
                <div className="w-full flex items-center justify-between flex-col md:flex-row md:gap-0 gap-15">
                    <div className="bg-primary-99 w-full md:w-[32%] h-[150px] md:h-52 rounded-2xl shadow-lg flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-lg rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/makeen_value/learning.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p> ارائه دوره‌های به‌روز</p>
                            <p>  با محتوای کاربردی و استاندارد</p>
                        </div>
                    </div>
                    <div className="bg-primary-99 w-full md:w-[32%] h-[150px] md:h-52 rounded-2xl shadow-lg flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-lg rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/makeen_value/tv.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p>یادگیری آسان</p>
                            <p>در هر زمان و هر مکان</p>
                        </div>
                    </div>
                    <div className="bg-primary-99 w-full md:w-[32%] h-[150px] md:h-52 rounded-2xl shadow-lg flex flex-col items-center ">
                        <div className="bg-on-error-40 w-[80%] h-[90px] md:h-[140px] shadow-lg rounded-2xl flex justify-center items-center -mt-8 ">
                            <img src="/images/makeen_value/conversation.png" alt="" className="h-18 w-18 md:w-23 md:h-23" />
                        </div>
                        <div className="flex flex-col justify-center items-center mt-6 text-[15px]">
                            <p>همراهی با شما</p>
                            <p>برای توسعه مهارت و ساخت آینده‌ای بهتر</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MakeenValue;