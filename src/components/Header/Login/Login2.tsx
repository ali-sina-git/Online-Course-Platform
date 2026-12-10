import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useEffect } from "react";
import { IoIosArrowBack } from "react-icons/io";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"

const Login2 = (stage: any) => {
    // const [numberInput, setNumberInput] = useState(0);
    const [timer, setTimer] = useState(120)
    const nextStage = () => {
        stage.setStage1('stage3')
    }

    useEffect(() => {
        setTimeout(() => {
            if (timer > 0) {
                setTimer(timer - 1)
            }
        }, 1000);
    })

    return (
        <div className="flex justify-center flex-col items-center">
            <img src="/images/makin-logo2.png" alt="" className="w-[80px] h-[80px] " />
            <p className="text-lg mt-6 font-bold">کد تایید را وارد کنید</p>
            <div className="mt-6">
                <p className="text-sm">کد تایید به شماره موبایل <span className="text-[#1977BA]">09123456789</span> ارسال شد.</p>
                <InputOTP maxLength={6} type="number" >
                    <div className="flex justify-between w-full mt-8">
                        <InputOTPGroup>
                            <InputOTPSlot index={5} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                        <InputOTPGroup>
                            <InputOTPSlot index={4} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                        <InputOTPGroup>
                            <InputOTPSlot index={3} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                        <InputOTPGroup>
                            <InputOTPSlot index={2} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                        <InputOTPGroup>
                            <InputOTPSlot index={1} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                        <InputOTPGroup>
                            <InputOTPSlot index={0} className="border-[1px] border-[#95C7FF] w-12 h-12" />
                        </InputOTPGroup>
                    </div>
                </InputOTP>
                <Button onClick={nextStage} className="rounded-2xl bg-[#003355] w-[423px] h-[48px] mt-8 flex justify-center items-center text-white text-sm font-bold ">تایید</Button>
                <div className="w-full flex flex-col justify-center items-center mt-4 gap-2">
                    <p className="text-sm text-[#1E1E1E] ">{timer} ثانیه مانده تا درخواست دوباره کد</p>
                    <Button className="hover:bg-[#003355] text-[#003355] text-sm font-bold mt-2 flex items-center gap-2 " >
                        ورود با رمز عبور
                        <IoIosArrowBack className="w-5 h-5" />
                    </Button>
                </div>
                <Button className="rounded-2xl border-[#003355] border-[1px] w-[423px] h-[48px] mt-6 flex justify-center items-center text-[#003355] text-sm font-bold ">تغییر شماره موبایل</Button>
            </div>
        </div>
    )
}

export default Login2;