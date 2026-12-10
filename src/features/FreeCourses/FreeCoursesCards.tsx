import BigCoursesCard from "../../components/Cards/BigCourseCard";

const FreeCoursesCards = () => {
    const freeCoursesList = [
        { id: 1, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        { id: 2, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        { id: 3, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
    ]

    return (
        <div className='w-full justify-center items-center flex'>
            <div className='w-[90%] flex justify-center md:justify-between flex-wrap'>
                {freeCoursesList.map((courseItem) => {
                    return (
                        <BigCoursesCard
                            key={courseItem.id}
                            courseImgSrc={courseItem.courseImgSrc}
                            courseName={courseItem.courseName}
                            coursePrice={courseItem.coursePrice}
                            courseScore={courseItem.courseScore}
                            courseTeacher={courseItem.courseTeacher}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default FreeCoursesCards;