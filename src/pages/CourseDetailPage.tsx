import DetailSection from "@/features/CourseDetailPage/DetailSection";
import DetailTab from "@/features/CourseDetailPage/DetailTab";
import Certificate from "@/features/CourseDetailPage/Certificate";
import JobOpportunity from "@/features/CourseDetailPage/JobOpportunity";
import RelatedCourses from "@/features/CourseDetailPage/RelatedCourses";
import AskedQuestions from "@/features/CourseDetailPage/AskedQuestions";
import BackupUpSection from "@/components/BackupUpSection";

const CourseDetailPage = () => {
    return (
        <div className="pt-[64px] flex justify-center flex-col items-center">
            <DetailSection />
            <DetailTab />
            <Certificate />
            <JobOpportunity />
            <RelatedCourses />
            <AskedQuestions />
            <BackupUpSection />
        </div>
    )
}

export default CourseDetailPage;