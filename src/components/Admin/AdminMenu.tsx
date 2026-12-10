import { NavLink } from "react-router-dom";
import { TbCategory2 } from "react-icons/tb";
import { GrGroup } from "react-icons/gr";
import { PiHeadphones } from "react-icons/pi";
import { PiBookOpenTextLight } from "react-icons/pi";
import { MdOutlineArticle } from "react-icons/md";
import { IoWalletOutline } from "react-icons/io5";
import { BiMessageDetail } from "react-icons/bi";
import { CiMedal } from "react-icons/ci";


const AdminMenu = () => {
    const userPages = [
        { icon: <TbCategory2 />, page: 'main-dashboard-page', name: 'داشبورد اصلی', id: 1 },
        { icon: <GrGroup />, page: 'user-management-page', name: 'مدیریت کاربران', id: 2 },
        { icon: <PiHeadphones />, page: 'user-backup-page', name: 'پشتیبانی کاربران', id: 3 },
        { icon: <PiBookOpenTextLight />, page: 'courses-management-page', name: 'مدیریت دوره‌ها', id: 4 },
        { icon: <MdOutlineArticle />, page: 'article-management-page', name: 'مقالات', id: 5 },
        { icon: <IoWalletOutline />, page: 'transaction-management-page', name: 'مدیریت مالی', id: 6 },
        { icon: <BiMessageDetail />, page: 'comments-management-page', name: 'نظرات و بازخوردها', id: 7 },
        { icon: <CiMedal />, page: 'certificates-management-page', name: 'گواهینامه‌ها', id: 8 },
    ]

    return (
        <div className="flex justify-center items-center w-[338px] h-[608px] bg-white shadow-md rounded-2xl sticky top-3">
            <div className="w-[290px] h-[576px] flex flex-col gap-6">
                <div className="h-[73px] w-full flex gap-2 border-[#E85E26] border-b">
                    <img src="/images/man4.jpg" alt="" className="rounded-[100px] w-14 h-14 shadow-lg " />
                    <div className="h-14 text-sm flex flex-col gap-3 text-right">
                        <p>علی رضایی</p>
                        <p className="text-[#73737E]">09123456789</p>
                    </div>
                </div>
                <div className="w-full h-[540px] flex flex-col gap-4">
                    {userPages.map(pageItem => {
                        return (
                            <NavLink
                                to={pageItem.page}
                                className={({ isActive, isPending }) =>
                                    isPending ? "" : isActive ? "flex gap-2 items-center text-sm text-white bg-[#003355] rounded-lg w-full h-10 pr-2" :
                                        "flex gap-2 items-center w-full h-10 rounded-lg text-sm text-[#73737E] pr-2 hover:text-[#003355] hover:bg-[#00335522] hover:delay-100 duration-400 "
                                }
                            >
                                {pageItem.icon}
                                {pageItem.name}
                            </NavLink>
                        )
                    })}
                    <NavLink
                        to={'/'}
                        className={({ isActive, isPending }) =>
                            isPending ? "" : isActive ? "flex items-center text-sm text-white bg-[#003355] rounded-lg w-full h-10 pr-2" :
                                "flex items-center w-full h-10 rounded-lg text-sm text-[#73737E] pr-2 hover:text-[#003355] hover:bg-[#00335522] hover:delay-100 duration-400 "
                        }
                    >
                        خروج
                    </NavLink>
                </div>
            </div>
        </div>
    )
}

export default AdminMenu;