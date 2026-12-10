import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const Login1 = (stage: any) => {
    const [numberInput, setNumberInput] = useState('');
    const nextStage = () => {
        // if (numberInput != '' && numberInput.length == 11) {
            stage.setStage1('stage2')
        // }
        // else {
        //     alert('لطفا تمامی فیلد‌ها را پر کنید.')
        // }
    }

    return (
        <div className="flex justify-center flex-col items-center">
            <img src="/images/makin-logo2.png" alt="" className="w-[80px] h-[80px] " />
            <p className="text-lg mt-6 font-bold">ورود / ثبت نام</p>
            <div className="mt-6">
                <p className="text-sm">شماره موبایل</p>
                <Input onChange={(e) => { setNumberInput(e.target.value) }} type="number" name="" id="" placeholder="شماره موبایل خود را وارد کنید..." className="text-[#003355] mt-2 border-[#95C7FF] border-[1px] w-[400px] h-[48px] pr-3 rounded-2xl "/>
                <Button onClick={nextStage} className="rounded-2xl bg-[#003355] w-[400px] h-[48px] mt-6 flex justify-center items-center text-white text-sm font-bold ">ورود</Button>
                <div className="w-full flex justify-center items-center ">
                    <p className="text-[#1C1C22] text-[13px] mt-4 ">با ورود یا ثبت‌نام <a href="" className="text-[#1977BA]">شرایط و قوانین</a> استفاده از سایت را می‌پذیرم.</p>
                </div>
                <div className="w-full flex justify-center items-center gap-[2%] mt-4">
                    <div className="w-[49%] h-[1px] bg-[#575765] "></div>
                    <p className="text-[#575765] text-[15px]">یا</p>
                    <div className="w-[49%] h-[1px] bg-[#575765] "></div>
                </div>
                <Button className="rounded-2xl border-[#003355] border-[1px] w-[400px] h-[48px] mt-6 flex justify-center items-center text-[#003355] text-sm font-bold ">ورود با حساب گوگل</Button>
            </div>
        </div>
    )
}

export default Login1;