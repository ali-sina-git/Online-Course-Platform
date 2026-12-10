import ArticleTitle from "../features/Articles/ArticleTitle";
import ArticleCards from "../features/Articles/ArticlesCards";
import BackupUpSection from "../components/BackupUpSection";
import NextPageSection from "../components/NextPageSection";

const ArticlesPage = () => {
    return (
        <div className="pt-[84px] flex items-center flex-col gap-4">
            <ArticleTitle />
            <ArticleCards />
            <BackupUpSection />
            <ArticleCards />
            <NextPageSection />
        </div>
    )
}

export default ArticlesPage;