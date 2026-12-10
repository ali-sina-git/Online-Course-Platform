import { Button } from "@/components/ui/button";

const FreeCoursesFilterBar = () => {
    return (
        <div className='flex w-[90%] h-[40px] justify-between'>
            <div className='flex gap-[8px] text-[#003355] text-[14px] overflow-x-auto h-[55px]'>
                <Button>جدیدترین</Button>
                <Button>محبوب ترین</Button>
                <Button>برنامه نویسی</Button>
                <Button>طراحی و دیزاین</Button>
                <Button>کسب و کار</Button>
                <Button>فناوری</Button>
            </div>
        </div>
    )
}

export default FreeCoursesFilterBar;