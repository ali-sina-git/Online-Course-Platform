import { Button } from "./ui/button";
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";
interface filterValue {
    setFilterCoursesList : any;
    link : string;
}

const FilterBar = (filter : filterValue) => {
    const filterNewest = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/new.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterPopular = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/popular.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterCheapest = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/cheap.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterCoding = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/code.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterDesign = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/design.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterBusiness = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/business.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }
    const filterTechnology = () => {
        filter.setFilterCoursesList(
            [
                { id: 1, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/technology.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 2, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/technology.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 3, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/technology.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 4, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/technology.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
                { id: 5, courseName: 'شروع برنامه نویسی با ', courseImgSrc: '/images/filter_pictures/technology.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
            ]
        )
    }

    return (
        <div className='flex w-full lg:h-[40px] justify-between lg:gap-0 gap-10'>
            <div className='flex gap-[8px] text-[#003355] text-[14px] max-sm:w-full overflow-x-auto'>
                <Button onClick={filterNewest}>جدیدترین</Button>
                <Button onClick={filterPopular}>محبوب ترین</Button>
                <Button onClick={filterCheapest}>ارزان ترین</Button>
                <Button onClick={filterCoding}>برنامه نویسی</Button>
                <Button onClick={filterDesign}>طراحی و دیزاین</Button>
                <Button onClick={filterBusiness}>کسب و کار</Button>
                <Button onClick={filterTechnology}>فناوری</Button>
            </div>
            <div className='flex items-center'>
                <Link to={filter.link} className="w-[100px] text-sm flex gap-2 text-[#003355] items-center ">
                    مشاهده همه
                    <IoIosArrowBack />
                </Link>
            </div>
        </div>
    )
}

export default FilterBar;