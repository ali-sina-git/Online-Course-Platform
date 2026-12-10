import FreeCoursesTitle from "../features/FreeCourses/FreeCoursesTitle";
import CoursesStatistics from "../components/CoursesStatistics";
import FreeCoursesFilterBar from "../features/FreeCourses/FreeCoursesFilterBar";
import FreeCoursesCards from "../features/FreeCourses/FreeCoursesCards";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";
    
const FreeCoursesPage = () => {
    return (
        <div className="pt-[84px] flex justify-center flex-col items-center gap-4">
            <FreeCoursesTitle />
            <div className="w-[90%]">
                <CoursesStatistics />
            </div>
            <FreeCoursesFilterBar />
            <FreeCoursesCards />
            <BackupUpSection />
            <FreeCoursesCards />
            <NextPageSection />
        </div>
    )
}

export default FreeCoursesPage;