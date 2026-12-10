import BigCoursesCard from "@/components/Cards/BigCourseCard"

const RelatedCourses = () => {
    const freeCoursesList = [
        { id: 1, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        { id: 2, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
        { id: 3, courseName: 'عنوان دوره', courseImgSrc: '/images/java.png', courseScore: 4.6, coursePrice: '1,950,000', courseTeacher: 'مدرس' },
    ]

    return (
        <div className='w-full mt-[50px] justify-center items-center flex flex-col'>
            <div className="w-[90%] mb-10">
                <h2 className='flex gap-4 w-[223px] h-12 font-semibold items-center text-2xl'>
                    <div className='w-1 h-14 rounded-[100px] bg-complementary-60'></div>
                    دوره های مرتبط
                </h2>
            </div>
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

export default RelatedCourses;