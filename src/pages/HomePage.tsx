import HeroMakin from "@/features/Home/HeroMakin";
import Statistics from "@/features/Home/Statistics";
import CoursesCategory from "../components/CourseCategory";
import PopularCourses from "../features/Home/PopularCourses";
import WhyMakin from "../features/Home/WhyMakin";
import FreeCourses from "../features/Home/FreeCourses";
import StartMakeen from "../components/StartMakin";
import WorkingCompany from "../features/Home/WorkingCompany";
import Article from "../features/Home/Article";
import StudentSampleWork from "../features/Home/StudentSampleWork";
import MakinBackup from "../components/MakinBackup";
import UsersComments from "../components/UsersComments";

const HomePage = () => {
    return (
        <div className="pt-[84px] flex justify-center flex-col gap-5">
            <HeroMakin />
            <div className="xl:-mt-10 lg:-mt-40"></div>
            <Statistics />
            <CoursesCategory />
            <PopularCourses />
            <WhyMakin />
            <FreeCourses />
            <StartMakeen />
            <WorkingCompany />
            <StudentSampleWork />
            <UsersComments />
            <MakinBackup />
            <Article />
        </div>
    )
}

export default HomePage;