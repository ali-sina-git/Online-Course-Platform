import { Button } from "@/components/ui/button";

const Register = (ver) => {
    const submit = () => {
        ver.setVerify(true);
    }

    return (
        <div className="flex justify-center flex-col items-center">
            <img src="/images/makin-logo2.png" alt="" className="w-[80px] h-[80px] mt-5" />
            <p className="text-lg mt-6 font-bold"> ثبت نام</p>
            <div className="text-right">
                <p className="text-sm mt-5">نام و نام خانوادگی</p>
                <input type="text" name="" id="" placeholder="نام و نام خوانوادگی خود را وارد کنید." className="text-[#003355] mt-2 border-[#95C7FF] border-[1px] w-[400px] h-[48px] pr-3 rounded-2xl " />
                <p className="text-sm mt-5">شماره موبایل</p>
                <input type="number" name="" id="" placeholder="شماره موبایل خود را وارد کنید." className="text-[#003355] mt-2 border-[#95C7FF] border-[1px] w-[400px] h-[48px] pr-3 rounded-2xl " />
                <p className="text-sm mt-5">ایمیل</p>
                <input type="email" name="" id="" placeholder="ایمیل خود را وارد کنید." className="text-[#003355] mt-2 border-[#95C7FF] border-[1px] w-[400px] h-[48px] pr-3 rounded-2xl " />
                <Button onClick={submit} className="rounded-2xl bg-[#003355] w-[400px] h-[48px] mt-6 flex justify-center items-center text-white text-sm font-bold ">تایید</Button>
            </div>
        </div>
    )
}

export default Register;