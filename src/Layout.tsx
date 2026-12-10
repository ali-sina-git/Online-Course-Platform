import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";
import ScrollToTop from "./components/ui/ScrollToTop";

const DefaultLayout = (user: any) => {
    return (
        <div>
            <Header userType={user.userType} setUserType={user.setUserType} />
            <ScrollToTop />
            <Outlet />
            <Footer/>
        </div>
    )
}

export default DefaultLayout;