import BusinessCoursesTitle from "@/features/BusinessCourses/BusinessCoursesTitle";
import CoursesStatistics from "../components/CoursesStatistics";
import CoursesFilterBar from "@/components/CoursesFilterBar";
import FreeCoursesCards from "../features/FreeCourses/FreeCoursesCards";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";

const BusinessCoursesPage = () => {
    return (
        <div className="pt-[64px] flex justify-center flex-col items-center">
            <BusinessCoursesTitle />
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

export default BusinessCoursesPage;