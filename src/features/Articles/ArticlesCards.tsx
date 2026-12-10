import BigArticleCard from "../../components/Cards/BigArticleCard";

const ArticleCards = () => {
    const articleList = [
        { id: 1, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 2, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 3, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
    ]

    return (
        <div className='w-full justify-center items-center flex'>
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

export default ArticleCards;