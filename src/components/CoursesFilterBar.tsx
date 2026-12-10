import { Button } from "./ui/button";

const CoursesFilterBar = () => {
    return (
        <div className='flex w-[90%] h-[40px] mt-20'>
            <div className='flex gap-[8px] text-[#003355] text-[14px]'>
                <Button>جدیدترین</Button>
                <Button>محبوب ترین</Button>
                <Button>ارزان ترین</Button>
            </div>
        </div>
    )
}

export default CoursesFilterBar;