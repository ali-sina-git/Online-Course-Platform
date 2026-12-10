import { Link } from "react-router-dom";
import { IoMoonOutline } from "react-icons/io5";
import { FaRegBell } from "react-icons/fa6";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { IoMdMenu } from "react-icons/io";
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

const UserHeader = () => {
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
        <div className="flex justify-center w-full h-[72px] fixed bg-white shadow-md z-10">
            <div className="w-[90%] flex items-center justify-between">
                <div className="flex gap-4 items-center">
                    <Sheet>
                        <SheetTrigger className="xl:hidden">
                            <button className="hover:bg-gray-400 hover:text-white rounded-md bg-white">
                                <IoMdMenu className="w-8 h-8" />
                            </button>
                        </SheetTrigger>
                        <SheetContent className="w-[250px]">
                            <SheetHeader>
                                <SheetTitle>
                                    <Link to={'/'} className='mt-7 flex w-[100px] gap-2 items-center justify-right'>
                                        <img src='/images/makinLogo.png' alt="makin logo" className='w-[34px] h-[34px]' />
                                        <h1 className='text-base'>مــکیــن</h1>
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col items-center justify-between w-full -mt-5 ">
                                <div className="w-full flex flex-col gap-2">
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
                        </SheetContent>
                    </Sheet>
                    <p className="text-lg font-semibold">پنل مدیریت</p>
                </div>
                <div className="flex gap-5 itesm-center">
                    <Link to={'/shopping-cart-page'} className='h-10 flex items-center hover:text-gray-500'>
                        <IoMoonOutline className='w-4 h-4' />
                    </Link>
                    <Link to={'received-messages-page'} className='h-10 flex items-center hover:text-gray-500'>
                        <FaRegBell className='w-4 h-4' />
                    </Link>
                    <Link to={'/'}>
                        <img src='/images/makin-logo2.png' alt="makin logo" className='w-12 h-12' />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default UserHeader;