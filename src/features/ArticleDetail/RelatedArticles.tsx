import BigArticleCard from "../../components/Cards/BigArticleCard";

const RelatedArticles = () => {
    const articleList = [
        { id: 1, year: 1404, articleName: 'ایده خود را به کسب‌وکار آنلاین موفق', description: 'هر کسب‌وکار بزرگ با یک ایده شروع می‌شود، اما فقط ایده کافی نیست. در این مقاله یاد می‌گیرید ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'مهدی هاشمی' },
        { id: 2, year: 1404, articleName: 'اصول طلایی طراحی رابط کاربری', description: 'طراحی حرفه‌ای فقط زیبا بودن نیست؛ باید کاربردی، قابل فهم و کاربرپسند باشد ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'مینا فتحی' },
        { id: 3, year: 1404, articleName: 'چگونه مشتریان اولین خود را پیدا کنیم؟', description: 'یافتن اولین مشتری همیشه سخت‌ترین مرحله است. این مقاله روش‌های عملی برای جذب...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'مریم نوروزی' },
    ]

    return (
        <div className='w-full mt-[50px] justify-center items-center flex flex-col'>
            <div className="w-[90%] mb-10">
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center text-2xl'>
                    <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                    مقاله‌های مرتبط
                </h2>
            </div>
            <div className='w-[90%] flex justify-center md:justify-between flex-wrap'>
                {articleList.map((articleItem) => {
                    return (
                        <BigArticleCard
                            key={articleItem.id}
                            year={articleItem.year}
                            articleName={articleItem.articleName}
                            description={articleItem.description}
                            category={articleItem.category}
                            readingTime={articleItem.readingTime}
                            writer={articleItem.writer}
                            articleImgSrc={articleItem.articleImgSrc}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default RelatedArticles;