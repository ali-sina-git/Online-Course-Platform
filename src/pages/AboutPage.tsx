import AboutMakin from "../features/About/AboutMakin";
import MakinPath from "../features/About/MakinPath";
import MakinTeachers from "@/features/About/MakinTeachers";
import ExecutiveTeam from "@/features/About/ExecutiveTeam";
import MakeenMission from "@/features/About/MakeenMission";
import MakinBackup from "@/components/MakinBackup";
import MakeenValue from "@/features/About/MakeenValue";
import BackupUpSection from "@/components/BackupUpSection";

const AboutPage = () => {
    return (
        <div className="pt-[84px] flex flex-col items-center gap-7">
            <AboutMakin />
            <MakinPath />
            <MakinTeachers />
            <ExecutiveTeam />
            <MakeenMission />
            <MakeenValue />
            <MakinBackup />
            <BackupUpSection />
        </div>
    )
}

export default AboutPage;