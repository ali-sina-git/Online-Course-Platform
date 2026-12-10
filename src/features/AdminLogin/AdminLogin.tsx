import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";

const AdminLogin = (user: any) => {
    return (
        <div className="flex justify-center items-center mt-10">
            <div className="flex flex-col gap-10 items-center">
                <div className="w-40 h-50 flex flex-col gap-6 items-center">
                    <div className="w-40 h-40 bg-on-error-40 rounded-[100%] shadow-md flex items-center justify-center ">
                        <img src="/images/makin-logo2.png" alt="" className="w-30 h-30" />
                    </div>
                    <p className="text-[22px]">ورود ادمین</p>
                </div>
                <div className="h-60 flex flex-col justify-between">
                    <div className="flex flex-col gap-6">
                        <div>
                            <p className="text-sm">شماره موبایل</p>
                            <Input type="number" name="" id="" placeholder="شماره موبایل خود را وارد کنید..." className="text-primary-30 mt-2 border-primary-80 border w-[400px] h-12 pr-3 rounded-2xl " />
                        </div>
                        <div>
                            <p className="text-sm">رمز عبور</p>
                            <Input type="password" name="" id="" placeholder="رمزعبور خود را وارد کنید..." className="text-primary-30 mt-2 border-primary-80 border w-[400px] h-12 pr-3 rounded-2xl " />
                        </div>
                    </div>
                    <p className="text-neutral-10 mt-4 flex gap-3 text-sm">
                        <Input type="checkbox" className="w-[18px] h-[18px] " />
                        مرا به خاطر بسپار
                    </p>
                    <Button onClick={() => {user.setUserType('admin')}} className="rounded-2xl bg-primary-30 w-100 mt-6 flex justify-center items-center text-white text-sm font-bold ">
                        <Link to={'/main-dashboard-page'} className="w-full h-10 flex items-center justify-center">
                            ورود
                        </Link>
                    </Button>
                </div>
                <Button className="hover:bg-primary-30 text-primary-30 text-sm font-bold mt-2 flex items-center gap-2 " >
                    فراموشی رمز عبور
                    <IoIosArrowBack className="w-5 h-5" />
                </Button>
            </div>
        </div>
    )
}

export default AdminLogin;