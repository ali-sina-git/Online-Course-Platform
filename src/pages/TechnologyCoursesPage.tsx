import TechnologyCoursesTitle from "@/features/TechnologyCourses/TechnologyCoursesTitle";
import CoursesStatistics from "../components/CoursesStatistics";
import CoursesFilterBar from "@/components/CoursesFilterBar";
import FreeCoursesCards from "../features/FreeCourses/FreeCoursesCards";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";

const TechnologyCoursesPage = () => {
    return (
        <div className="pt-[64px] flex justify-center flex-col items-center">
            <TechnologyCoursesTitle />
            <div className="w-[90%]">
                <CoursesStatistics />
            </div>
            <CoursesFilterBar />
            <FreeCoursesCards />
            <div className="mt-5"></div>
            <BackupUpSection />
            <FreeCoursesCards />
            <div className="mt-10"></div>
            <NextPageSection />
        </div>
    )
}

export default TechnologyCoursesPage;