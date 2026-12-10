import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import ArticleCard from './Article/ArticleCard';
import FilterBar from '@/components/FilterBar';
import "swiper/css/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { Button } from '@/components/ui/button';
import { Navigation } from 'swiper/modules';
import { useState } from 'react';
const Article = () => {
    const [articleList, setArticleList] = useState([
        { id: 1, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 2, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 3, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 4, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
        { id: 5, year: 1404, articleName: 'عنوان', description: 'لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است ...', articleImgSrc: '/images/java.png', readingTime: 5, category: 'دسته‌بندی دوره', writer: 'نویسنده' },
    ])

    return (
        <div className='w-full justify-center items-center flex flex-col'>
            <div className='w-[90%]'>
                <h2 className='flex gap-4 w-[223px] h-12 text-[18px] font-semibold items-center'>
                    <div className='w-1 h-12 rounded-[100px] bg-complementary-60'></div>
                    مقالات
                </h2>
                <FilterBar link='/ArticlesPage' setFilterCoursesList={setArticleList} />
            </div>
            <div className='w-full'>
                <div className='md:mr-[5%] mr-0'>
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            nextEl: '.next-btn-a',
                            prevEl: '.perv-btn-a',
                        }}
                        breakpoints={{
                            720: { slidesPerView: 2 },
                            1000: { slidesPerView: 3 },
                            1350: { slidesPerView: 4 }
                        }}
                        className=''
                        spaceBetween={10}
                        slidesPerView={1}
                        onSlideChange={() => console.log('slide change')}
                        onSwiper={(swiper) => console.log(swiper)}
                    >
                        {articleList.map((articleItem) => {
                            return (
                                <SwiperSlide>
                                    <div className='flex justify-center items-center w-full'>
                                        <ArticleCard
                                            key={articleItem.id}
                                            year={articleItem.year}
                                            articleName={articleItem.articleName}
                                            description={articleItem.description}
                                            category={articleItem.category}
                                            readingTime={articleItem.readingTime}
                                            writer={articleItem.writer}
                                            articleImgSrc={articleItem.articleImgSrc}
                                        />
                                    </div>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>
                </div>
                <div className='flex justify-center items-center flex-col w-full'>
                    <div className='w-[84px] h-10 flex gap-1'>
                        <Button className='perv-btn-a w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30 '>
                            <IoIosArrowForward />
                        </Button>
                        <Button className='next-btn-a w-10 bg-on-error-40 rounded-2xl flex justify-center items-center border-primary-30 border text-primary-30 '>
                            <IoIosArrowBack />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Article;