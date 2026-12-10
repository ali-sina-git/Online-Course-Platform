import ArticleToppic from "@/features/ArticleDetail/ArticleToppic";
import Description from "@/features/ArticleDetail/Description";
import RelatedArticles from "@/features/ArticleDetail/RelatedArticles";
import BackupUpSection from "@/components/BackupUpSection";

const ArticleDetailPage = () => {
    return (
        <div className="pt-[64px] flex items-center flex-col">
            <ArticleToppic />
            <Description />
            <RelatedArticles />
            <BackupUpSection />
        </div>
    )
}

export default ArticleDetailPage;