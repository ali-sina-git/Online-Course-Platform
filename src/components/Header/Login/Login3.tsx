import { Button } from "@/components/ui/button";
import { IoIosArrowBack } from "react-icons/io";

const Login3 = (stage: any) => {
    const nextStage = () => {
        stage.setStage1('stage3')
    }

    return (
        <div className="flex justify-center flex-col items-center">
            <img src="/images/makin-logo2.png" alt="" className="w-[80px] h-[80px] " />
            <p className="text-lg mt-6 font-bold">ورود</p>
            <div className="mt-6">
                <p className="text-sm">رمز عبور</p>
                <input type="text" name="" id="" placeholder="رمز عبور خود را وارد کنید..." className="text-[#003355] mt-2 border-[#95C7FF] border-[1px] w-[400px] h-[48px] pr-3 rounded-2xl " />
                <p className="text-[#1C1C22] mt-4 flex gap-3 text-sm">
                    <input type="checkbox" className="w-[18px] h-[18px] " />
                    مرا به خاطر بسپار
                </p>
                <Button onClick={nextStage} className="rounded-2xl bg-[#003355] w-[400px] h-[48px] mt-6 flex justify-center items-center text-white text-sm font-bold ">ورود</Button>
                <div className="flex flex-col justify-center items-center">
                    <Button className="hover:bg-[#003355] text-[#003355] text-sm font-bold mt-2 flex items-center gap-2 " >
                        فراموشی رمز عبور
                        <IoIosArrowBack className="w-5 h-5" />
                    </Button>
                    <Button className="hover:bg-[#003355] text-[#003355] text-sm font-bold mt-2 flex items-center gap-2 " >
                        ورود با رمز یکبار مصرف
                        <IoIosArrowBack className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Login3;