import { Button } from "@/components/ui/button";
import { FaRegCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";

const RegisterComplete = () => {
    return (
        <div className="flex justify-center flex-col items-center gap-6 mt-5">
            <div className="rounded-[100px] w-[96px] h-[96px] bg-[#006D2E] flex justify-center items-center text-white">
                <FaRegCircleCheck className="w-10 h-10" />
            </div>
            <p className="text-lg font-bold">تکمیل ثبت نام</p>
            <p className="font-bold ">ثبت نام شما با موفقیت انجام شد.</p>
            <Button className="rounded-2xl bg-[#003355] w-[400px] h-[48px] flex justify-center items-center text-white text-sm font-bold ">پایان ثبت‌ نام</Button>
        </div>
    )
}

export default RegisterComplete;