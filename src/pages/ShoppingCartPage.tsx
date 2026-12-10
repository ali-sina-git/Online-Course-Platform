import ShoppingCartTitle from "@/features/ShoppingCart/ShoppingCartTitle";
import ShoppingCartCourses from "@/features/ShoppingCart/ShoppingCartCourses";
import BackupUpSection from "@/components/BackupUpSection";

const ShoppingCartPage = () => {
    return (
        <div className="pt-[84px] flex items-center flex-col gap-4">
            <ShoppingCartTitle />
            <ShoppingCartCourses />
            <BackupUpSection />
        </div>
    )
}

export default ShoppingCartPage;