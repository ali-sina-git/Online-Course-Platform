import { NavLink } from "react-router-dom";
import { TbCategory2 } from "react-icons/tb";
import { PiBookOpenTextThin } from "react-icons/pi";
import { RiHeartAdd2Line } from "react-icons/ri";
import { CiCreditCard1 } from "react-icons/ci";
import { CiMedal } from "react-icons/ci";
import { FaRegEnvelope } from "react-icons/fa";
import { FaRegClipboard } from "react-icons/fa";
import { PiWallet } from "react-icons/pi";
import { LuUserPen } from "react-icons/lu";
import { IoExitOutline } from "react-icons/io5";

const UserMenu = () => {
    const userPages = [
        { icon: <TbCategory2 className="w-4 h-4" />, page: 'student-panel-page', name: 'پنل هنرجو', id: 1 },
        { icon: <PiBookOpenTextThin className="w-4 h-4" />, page: 'bought-courses-page', name: 'دوره های خریداری شده', id: 2 },
        { icon: <RiHeartAdd2Line className="w-4 h-4" />, page: 'favorite-courses-page', name: 'دوره‌های مورد علاقه', id: 3 },
        { icon: <CiCreditCard1 className="w-4 h-4" />, page: 'transaction-list-page', name: 'لیست تراکنش‌ها', id: 4 },
        { icon: <CiMedal className="w-4 h-4" />, page: 'certificates-page', name: 'گواهینامه‌ها', id: 5 },
        { icon: <FaRegEnvelope className="w-4 h-4" />, page: 'received-messages-page', name: 'پیام‌های دریافتی', id: 6 },
        { icon: <FaRegClipboard className="w-4 h-4" />, page: 'comments-page', name: 'نظرات و سوالات ثبت‌شده', id: 7 },
        { icon: <PiWallet className="w-4 h-4" />, page: 'wallet-page', name: 'کیف پول', id: 8 },
        { icon: <LuUserPen className="w-4 h-4" />, page: 'user-account-page', name: 'حساب کاربری', id: 9 },
    ]

    return (

        <div className="flex justify-center items-center w-[338px] h-[669px] bg-white shadow-md rounded-2xl sticky -top-13 xl:flex hidden">
            <div className="w-[290px] h-[637px] flex flex-col gap-6">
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
                                    isPending ? "" : isActive ? "flex items-center text-sm text-white bg-[#003355] rounded-lg w-full h-10 pr-2 gap-2" :
                                        "flex items-center w-full h-10 rounded-lg text-sm gap-2 text-[#73737E] pr-2 hover:text-[#003355] hover:bg-[#00335522] hover:delay-100 duration-400 "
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
                            isPending ? "" : isActive ? "flex gap-2 items-center text-sm text-white bg-[#003355] rounded-lg w-full h-10 pr-2" :
                                "flex gap-2 items-center w-full h-10 rounded-lg text-sm text-[#73737E] pr-2 hover:text-[#003355] hover:bg-[#00335522] hover:delay-100 duration-400 "
                        }
                    >
                        <IoExitOutline className="w-4 h-4" />
                        خروج
                    </NavLink>
                </div>
            </div>
        </div>

    )
}

export default UserMenu;