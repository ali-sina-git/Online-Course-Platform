import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import AboutUs from "./DetailTab/AboutUs";
import CourseAbilities from "./DetailTab/CourseAbilities";
import CourseAchievement from "./DetailTab/CourseAchievement";
import PrerequisiteCourse from "./DetailTab/PrerequisiteCourse";
import CourseHeadline from "./DetailTab/CourseHeadline";
import CourseComments from "./DetailTab/CourseComments";
import SampleWorks from "./DetailTab/SampleWorks";
import CourseTeacher from "./DetailTab/CourseTeacher";

const DetailTab = () => {
    return (
        <div className="w-full mt-20">
            <Tabs defaultValue="about-us" className="w-full flex justify-center items-center" style={{ direction: 'rtl' }}>
                <TabsList className="w-[90%] bg-0 text-neutral-40">
                    <div className="border-b pb-4 border-primary-70 w-full flex justify-center items-center">
                        <div className="w-[95%] flex justify-between gap-1 overflow-x-auto">
                            <TabsTrigger className="h-12 rounded-2xl" value="about-us">درباره دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="course-abilities">ویژگی‌های دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="course-achievement">دستاوردهای دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="course-prerequisite">پیش‌نیازهای دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="course-headline">سرفصل‌های دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="course-teacher">مدرس دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="user-comments">نظرات کاربران دوره</TabsTrigger>
                            <TabsTrigger className="h-12 rounded-2xl" value="student-sample-work">نمونه کارهای کاربران دوره</TabsTrigger>
                        </div>
                    </div>
                </TabsList>
                <div className="w-full flex justify-center flex-col">
                    <TabsContent value="about-us"><AboutUs /></TabsContent>
                    <TabsContent value="course-abilities"><CourseAbilities /></TabsContent>
                    <TabsContent value="course-achievement"><CourseAchievement /></TabsContent>
                    <TabsContent value="course-prerequisite"><PrerequisiteCourse /></TabsContent>
                    <TabsContent value="course-headline"><CourseHeadline /></TabsContent>
                    <TabsContent value="course-teacher"><CourseTeacher /></TabsContent>
                    <TabsContent value="user-comments"><CourseComments /></TabsContent>
                    <TabsContent value="student-sample-work"><SampleWorks /></TabsContent>
                </div>
            </Tabs>
        </div>
    )
}

export default DetailTab;