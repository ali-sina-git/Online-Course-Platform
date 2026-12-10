import { Button } from "@/components/ui/button";
import { IoMdArrowBack } from "react-icons/io";

const ShoppingCartPrice = () => {
    return (
        <div className="w-full bg-white shadow-md h-[458px] rounded-2xl flex justify-center items-center">
            <div className="w-[90%] h-[420px] flex flex-col justify-between">
                <div className="text-[15px] flex justify-between w-full">
                    <p>قیمت دوره‌ها</p>
                    <p>قیمت دوره‌ها</p>
                </div>
                <div className="text-[15px] flex justify-between w-full">
                    <p>مبلغ تخفیف‌ها</p>
                    <p>مبلغ تخفیف‌ها</p>
                </div>
                <div className="text-[15px] flex justify-between w-full">
                    <p>مبلغ قابل پرداخت</p>
                    <p>مبلغ قابل پرداخت</p>
                </div>
                <div className="bg-[#B1B1C3] w-full h-[2px] ">
                </div>
                <div className="w-full flex justify-between">
                    <input type="text" className="text-[#003355] border-[#003355] border-[1px] h-[40px] rounded-2xl pr-3 w-[80%] " placeholder="کد تخفیف خود را وارد کنید" />
                    <Button className="text-[#003355] border-[1px] border-[#003355] w-[63px] ">اعمال</Button>
                </div>
                <div className="bg-[#B1B1C3] w-full h-[2px] ">
                </div>
                <div className="text-[13px] ">
                    پرداخت از طریق کیف پول
                </div>
                <div className="text-[13px] text-[#003355] flex gap-[20px] items-center ">
                    شارژ کیف پول
                    <IoMdArrowBack className="w-4 h-4" />
                </div>
                <div className="bg-[#B1B1C3] w-full h-[2px] ">
                </div>
                <div>
                    <Button className="text-white bg-[#003355] w-full h-10 ">پرداخت</Button>
                </div>
            </div>
        </div>
    )
}

export default ShoppingCartPrice;