import AdminHeader from "./components/Admin/AdminHeader";
import AdminMenu from "./components/Admin/AdminMenu";
import UserHeader from "./components/User/UserHeader";
import UserMenu from "./components/User/UserMenu";
import { Outlet } from "react-router-dom";
import ScrollToTop from "./components/ui/ScrollToTop";

const ManagementLayout = (user: any) => {
    return (
        <div>
            {user.userType == 'admin' &&
                <AdminHeader />
            }
            {user.userType == 'user' &&
                <UserHeader />
            }
            <ScrollToTop />
            <div className="pt-24 w-full flex justify-center pb-5">
                <div className="w-[90%] flex justify-between ">
                    {user.userType == 'admin' &&
                        <AdminMenu />
                    }
                    {user.userType == 'user' &&
                        <UserMenu />
                    }
                    <main className="w-full xl:w-[70%]">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    )
}

export default ManagementLayout;