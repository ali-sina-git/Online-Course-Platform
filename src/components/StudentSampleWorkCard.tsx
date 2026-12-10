import { CiStar } from "react-icons/ci";
import { TbCategory2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { BsHeart } from "react-icons/bs";
interface sampleListValue {
    sampleImgSrc: string;
    studentName: string;
    sampleCategory: string;
    sampleScore: number;
}

const StudentSampleWorkCard = (sampleWorkList: sampleListValue) => {

    return (
        <div className="w-[312px] h-[356px] flex justify-center flex-col">
            <div className="bg-white w-full h-[262px] flex items-center mt-[35px] flex-col rounded-t-2xl rounded-l-2xl rounded-bl-[30px]">
                <img src={sampleWorkList.sampleImgSrc} alt="" className='w-[264px] h-[248px] mt-[-35px] rounded-2xl' />
                <div className="">
                    <div className='w-[264px] h-[109px] flex flex-col gap-[16px] mt-3'>
                        <p>{sampleWorkList.studentName}</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex ">
                <div className="h-[58px] w-[274px] bg-white rounded-b-2xl rounded-bl-[30px] flex justify-center items-center ">
                    <div className='h-[32px] flex rounded-[8px] bg-[#E4F2FF] justify-center items-center w-[216px]'>
                        <div className='w-[184px] h-[32px] flex justify-between items-center text-[13px] text-[#575765]'>
                            <p className='flex gap-[4px]'>
                                <TbCategory2 className='w-[18px] h-[18px]' />
                                {sampleWorkList.sampleCategory}
                            </p>
                            <p className='flex gap-[4px]'>
                                <CiStar className='w-[18px] h-[18px]' />
                                {sampleWorkList.sampleScore}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-[#FAFAFA] w-[58px] h-[58px] -mt-1 -mr-1 rounded-xl flex justify-end items-end">
                    <Button className="h-[48px] w-[48px] bg-[#E85E26] rounded-2xl text-white">
                        <BsHeart className="w-[24px] h-[24px] " />
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default StudentSampleWorkCard;