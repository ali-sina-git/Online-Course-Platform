import { TbCategory2 } from "react-icons/tb";
import { GoClock } from "react-icons/go";
import { Button } from "../ui/button";
import { AiOutlineExport } from "react-icons/ai";
import { Link } from "react-router-dom";
interface articleValue {
    articleImgSrc : string;
    articleName : string;
    description : string;
    writer : string;
    year : number;
    category : string;
    readingTime : number;
}

const BigArticleCard = (articleList : articleValue) => {
    return (
        <div className="w-[300px] sm:w-[338.5px] xl:w-[395px] h-[440px] sm:h-[460px] lg:h-[526px] flex justify-center flex-col mb-9">
            <div className="bg-white w-full h-[370px] sm:h-[390px] md:h-[450px] flex items-center mt-[35px] flex-col rounded-t-2xl rounded-l-2xl rounded-bl-[30px]">
                <Link to={'/article-detail-page'} >
                    <img src={articleList.articleImgSrc} alt="" className='w-[240px] sm:w-[250px] md:w-[280px] lg:w-[300px] xl:w-[320px] h-[240px] sm:h-[250px] md:w-[280px] lg:h-[300px] xl:h-[320px] -mt-[30px] rounded-2xl ' />
                </Link>
                <div className="">
                    <div className='w-[240px] sm:w-[250px] md:w-[280px] lg:w-[300px] xl:w-[320px] h-[149px] flex flex-col gap-[16px] mt-3'>
                        <p className="mt-1">{articleList.articleName}</p>
                        <p className='text-[#73737E]'>{articleList.description}</p>
                        <div className='flex justify-between text-[16px] text-[#73737E]'>
                            <p>{articleList.writer}</p>
                            <p>{articleList.year}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full flex ">
                <div className="h-[58px] w-[250px] sm:w-[300px] md:w-[344px] bg-white rounded-b-2xl rounded-bl-[30px] flex justify-center items-center ">
                    <div className='h-[32px] flex rounded-[8px] bg-[#E4F2FF] justify-center items-center  w-[200px] sm:w-[220px] md:w-[248px] lg:w-[255px] xl:w-[270px]'>
                        <div className='w-[184px] h-[32px] flex justify-between items-center text-[13px] text-[#575765]'>
                            <p className='flex gap-[4px]'>
                                <TbCategory2 className='w-[18px] h-[18px]' />
                                {articleList.category}
                            </p>
                            <p className='flex gap-[4px]'>
                                <GoClock className='w-[18px] h-[18px]' />
                                {articleList.readingTime} دقیقه
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-[#FAFAFA] w-[58px] h-[58px] -mt-1 -mr-1 rounded-xl flex justify-end items-end">
                    <Button className="h-[48px] w-[48px] bg-[#E85E26] rounded-2xl text-white">
                        <AiOutlineExport className="w-[24px] h-[24px] " />
                    </Button>
                </div>
            </div>
        </div >
    )
}

export default BigArticleCard;