import { Button } from "./ui/button";
import { FaArrowUpLong } from "react-icons/fa6";
import { CiHeadphones } from "react-icons/ci";

const BackupUpSection = () => {
    return (
        <div className="w-[90%] flex justify-between fixed top-[90%] bottem- z-[4]">
            <Button
                onClick={() => window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "smooth",
                })}
                className="w-[56px] h-[56px] bg-[#E85E26] text-white hover:bg-gray-400"
            >
                <FaArrowUpLong />
            </Button>
            <Button
                className="w-[108px] h-[48px] bg-[#E85E26] gap-[8px] text-white hover:bg-gray-400"
            >
                <CiHeadphones />
                پشتیبانی
            </Button>
        </div >
    )
}

export default BackupUpSection;