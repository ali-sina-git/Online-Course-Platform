import { PiBookOpenTextThin } from "react-icons/pi";
import { PiNotebook } from "react-icons/pi";
import { LuNotebookPen } from "react-icons/lu";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { GoClock } from "react-icons/go";
import { PiNotepad } from "react-icons/pi";
import { FaRegCirclePlay } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

const CourseHeadline = () => {
    const courseList = [
        { id: '1', lessonTitle: 'عنوان درس', title: 'مبانی طراحی رابط کاربری (UI Fundamentals)', chapter: 'فصل اول', min: 180, lesson: 5, task: 1 },
        { id: '2', lessonTitle: 'عنوان درس', title: 'شروع کار با Figma', chapter: 'فصل دوم', min: 150, lesson: 5, task: 2 },
        { id: '3', lessonTitle: 'عنوان درس', title: 'طراحی کامپوننت و Design System', chapter: 'فصل سوم', min: 170, lesson: 5, task: 7 },
        { id: '4', lessonTitle: 'عنوان درس', title: 'پروتوتایپ‌سازی و تجربه کاربری', chapter: 'فصل چهارم', min: 160, lesson: 5, task: 6 },
        { id: '5', lessonTitle: 'عنوان درس', title: 'پروژه نهایی و ورود به بازار کار', chapter: 'فصل پنجم', min: 150, lesson: 5, task: 8 },
    ]

    return (
        <div className="flex mt-20 w-full justify-center items-center">
            <div className="w-[90%] flex flex-col gap-8">
                <h2 className='flex gap-[16px] h-[48px] text-[18px] font-semibold items-center text-lg'>
                    <div className='w-[4px] h-[48px] rounded-[100px] bg-[#E85E26]'></div>
                    سرفصل‌های دوره
                </h2>
                <div className="w-full h-[76px] bg-[#003355] mt-8 flex justify-center items-center rounded-2xl text-white text-lg">
                    <div className="w-[90%] flex justify-between ">
                        <div className="flex justify-center items-center gap-2">
                            <PiBookOpenTextThin />
                            5 فصل
                        </div>
                        <div className="flex justify-center items-center gap-2">
                            <PiNotebook />
                            20 درس
                        </div>
                        <div className="flex justify-center items-center gap-2">
                            <LuNotebookPen />
                            10 تمرین
                        </div>
                    </div>
                </div>
                <div className="mt-10">
                    <Accordion type="single" collapsible className="flex flex-col gap-5 w-full">
                        {courseList.map(courseItem => {
                            return (
                                <AccordionItem value={courseItem.id} className=" w-full flex flex-col gap-4 ">
                                    <AccordionTrigger className="px-10 flex items-center relative bg-[#FFF9F7] rounded-2xl shadow-md">
                                        <div className="flex gap-4">
                                            <p className="text-[#E85E26] flex flex-col justify-center ">{courseItem.id}</p>
                                            <div className="flex flex-col items-start">
                                                <p className="text-right">{courseItem.title}</p>
                                                <p>{courseItem.chapter}</p>
                                            </div>
                                        </div>
                                        <div className="bg-[#E4F2FF] h-[48px] w-[314px] rounded-lg left-20 absolute flex justify-center items-center">
                                            <div className="w-[90%] flex justify-between items-center">
                                                <p className="flex items-center gap-2 text-[#575765]">
                                                    <GoClock />
                                                    {courseItem.min} دقیقه
                                                </p>
                                                <p className="flex items-center gap-2 text-[#575765]">
                                                    <PiNotepad />
                                                    {courseItem.lesson} درس
                                                </p>
                                                <p className="flex items-center gap-2 text-[#575765]">
                                                    <LuNotebookPen />
                                                    {courseItem.task} تمرین
                                                </p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="mt-3 flex flex-col gap-5 w-full">
                                        {courseList.map(courseItem => {
                                            return (
                                                <div className="h-[65px] relative bg-[#FAFCFF] rounded-2xl border-[#003355] border-[1px] w-full items-center flex px-10">
                                                    <div className="flex gap-4 ">
                                                        <p className="text-[#E85E26] flex flex-col justify-center ">{courseItem.id}</p>
                                                        <div className="flex flex-col items-start">
                                                            <p className="text-right">{courseItem.lessonTitle}</p>
                                                        </div>
                                                    </div>
                                                    <div className="bg-[#E4F2FF] h-[32px] w-[212px] rounded-lg left-20 absolute flex justify-center items-center">
                                                        <div className="w-[90%] flex justify-between items-center">
                                                            <p className="flex items-center gap-2 text-[#575765]">
                                                                <GoClock />
                                                                {courseItem.min} دقیقه
                                                            </p>
                                                            <p className="flex items-center gap-2 text-[#575765]">
                                                                <LuNotebookPen />
                                                                {courseItem.task} تمرین
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <Button className="absolute left-7">
                                                        <FaRegCirclePlay  />
                                                    </Button>
                                                </div>
                                            )
                                        })}
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                </div>
            </div>
        </div>
    )
}

export default CourseHeadline;