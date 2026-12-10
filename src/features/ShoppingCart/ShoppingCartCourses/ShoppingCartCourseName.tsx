import { Button } from "@/components/ui/button";
import { BsTrash3 } from "react-icons/bs";
import { PiNotePencil } from "react-icons/pi";
import { PiNotepad } from "react-icons/pi";
import { IoBookOutline } from "react-icons/io5";

const ShoppingCartCourseName = () => {
    return (
        <div className="w-full bg-white shadow-md h-[395px] sm:h-[370px] md:h-[197px] rounded-2xl flex items-center justify-center">
            <div className="w-[95%] flex justify-between md:flex-row flex-col gap-2 ">
                <img src="/images/filter_pictures/cheap.png" alt="" className="w-[272px] h-[183px] rounded-2xl self-center md:self-right " />
                <div className="flex flex-col w-full md:w-[68%] xl:w-[60%] justify-between ">
                    <div className="h-[101px] flex justify-between w-full">
                        <div className="flex flex-col gap-4">
                            <p className="text-[15px] font-bold ">عنوان دوره</p>
                            <p className="text-[13px] text-[#575765] ">مدرس</p>
                            <p className="text-sm text-[#575765] ">توضیح دوره</p>
                        </div>
                        <div>
                            <Button className="text-black">
                                <BsTrash3 />
                            </Button>
                        </div>
                    </div>
                    <div className="sm:h-[40px] flex justify-between w-full sm:flex-row flex-col sm:gap-0 gap-5 ">
                        <div className="w-full sm:w-[60%] bg-[#E4F2FF] h-[40px] flex justify-around rounded-2xl text-[13px] text-[#575765] ">
                            <div className="flex items-center gap-1">
                                <IoBookOutline className="w-[18px] h-[18px] " />
                                فصل
                            </div>
                            <div className="flex items-center gap-1">
                                <PiNotepad className="w-[18px] h-[18px] " />
                                درس
                            </div>
                            <div className="flex items-center gap-1">
                                <PiNotePencil className="w-[18px] h-[18px] " />
                                تمرین
                            </div>
                        </div>
                        <div className="w-full sm:w-auto">
                            <Button className="text-[#003355] border-[1px] border-[#003355] w-full sm:w-[168px] ">
                                قیمت
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShoppingCartCourseName;