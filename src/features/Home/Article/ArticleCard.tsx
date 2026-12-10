import { GoClock } from "react-icons/go";
import { TbCategory2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import { AiOutlineExport } from "react-icons/ai";
import { Link } from "react-router-dom";
interface articleListValue {
    articleImgSrc: string;
    articleName: string;
    description: string;
    category: string;
    readingTime: number;
    year: number;
    writer: string;
}

const ArticleCard = (articleList: articleListValue) => {
    return (
        <div className="w-[312px] h-[485px] flex justify-center flex-col">
            <div className="bg-white w-full h-[405px] flex items-center flex-col rounded-t-2xl rounded-l-2xl rounded-bl-[30px]">
                <Link to={'/article-detail-page'} >
                    <img src={articleList.articleImgSrc} alt="" className='w-[264px] h-[248px] mt-3 rounded-2xl' />
                </Link>
                <div className="">
                    <div className='w-[264px] h-[109px] flex flex-col gap-4 mt-1'>
                        <p>{articleList.articleName}</p>
                        <p className='text-neutral-50'>{articleList.description}</p>
                    </div>
                </div>
            </div>
            <div className="w-full flex ">
                <div className="h-[58px] w-[274px] bg-white rounded-b-2xl rounded-bl-[30px] flex justify-center items-center ">
                    <div className='h-8 flex rounded-xl bg-primary-95 justify-center items-center w-[216px]'>
                        <div className='w-[184px] h-8 flex justify-between items-center text-[13px] text-neutral-40'>
                            <p className='flex gap-1'>
                                <TbCategory2 className='w-[18px] h-[18px]' />
                                {articleList.category}
                            </p>
                            <p className='flex gap-1'>
                                <GoClock className='w-[18px] h-[18px]' />
                                {articleList.readingTime} دقیقه
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-[#FAFAFA] w-[58px] h-[58px] -mt-1 -mr-1 rounded-xl flex justify-end items-end">
                    <Button className="h-12 w-12 bg-complementary-60 rounded-2xl text-white">
                        <AiOutlineExport className="w-6 h-6 " />
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default ArticleCard;