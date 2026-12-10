import CoursesCategory from "../components/CourseCategory";
import CodingCourses from "../features/CoursesCategory/CodingCourses";
import DesignCourses from "../features/CoursesCategory/DesignCourses";
import StartMakeen from "../components/StartMakin";
import BusinessCourses from "../features/CoursesCategory/BusinessCourses";
import TechnologyCourses from "../features/CoursesCategory/TechnologyCourses";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";

const CoursesCategoryPage = () => {
    return (
        <div className="pt-[84px] flex justify-center flex-col items-center gap-4">
            <CoursesCategory />
            <CodingCourses />
            <DesignCourses />
            <StartMakeen />
            <BusinessCourses />
            <BackupUpSection />
            <TechnologyCourses />
            <NextPageSection />
        </div>
    )
}

export default CoursesCategoryPage;