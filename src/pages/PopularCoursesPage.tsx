import PopularCoursesTitle from "@/features/PopularCourses/PopularCoursesTitle";
import CoursesStatistics from "../components/CoursesStatistics";
import FreeCoursesFilterBar from "../features/FreeCourses/FreeCoursesFilterBar";
import FreeCoursesCards from "../features/FreeCourses/FreeCoursesCards";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";

const PopularCoursesPage = () => {
    return (
        <div className="pt-[64px] flex justify-center flex-col items-center">
            <PopularCoursesTitle />
            <div className="w-[90%]">
                <CoursesStatistics />
            </div>
            <FreeCoursesFilterBar />
            <FreeCoursesCards />
            <div className="mt-5"></div>
            <BackupUpSection />
            <FreeCoursesCards />
            <div className="mt-10"></div>
            <NextPageSection />
        </div>
    )
}

export default PopularCoursesPage;