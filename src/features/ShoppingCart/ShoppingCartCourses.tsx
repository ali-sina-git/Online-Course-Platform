import ShoppingCartCourseName from "./ShoppingCartCourses/ShoppingCartCourseName";
import ShoppingCartPrice from "./ShoppingCartCourses/ShoppingCartPrice";

const ShoppingCartCourses = () => {
    return (
        <div className="w-[90%] flex flex-col xl:flex-row gap-5 xl:gap-[2%]">
            <div className="w-full xl:w-[65%] flex flex-col gap-5">
                <ShoppingCartCourseName />
                <ShoppingCartCourseName />
            </div>
            <div className="w-full xl:w-[33%]">
                <ShoppingCartPrice />
            </div>
        </div>
    )
}

export default ShoppingCartCourses;