import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import { RiUserLine } from "react-icons/ri";
import { RiShoppingCartLine } from "react-icons/ri";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import LoginPage from "./LoginPage";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "../ui/button";
import { useState } from "react";
import { GoHeart } from "react-icons/go";
import { FaRegBell } from "react-icons/fa6";
import { useEffect } from "react";

const Header = (user: any) => {
    const [stage1, setStage1] = useState('stage1');
    useEffect(() => {
        if(stage1 == 'stage3') {
            user.setUserType('user');
        } 
    })

    return (
        <header className="fixed flex w-full h-[64px] bg-white z-[10] justify-center items-center shadow-lg">
            <div className='w-[90%] flex items-center justify-between'>
                <div className='flex'>
                    <Link to={'/'} className='flex w-[100px] gap-[8px] items-center justify-right'>
                        <img src='/images/makinLogo.png' alt="makin logo" className='w-[34px] h-[34px]' />
                        <h1 className='text-base'>مــکیــن</h1>
                    </Link>
                </div>
                <div className='sm:w-[320px] w-[250px] h-[40px] relative mr-[20px]'>
                    <CiSearch className='w-[16px] h-[16px] absolute left-[16px] right-[16px] top-[13px] bottom-[10px]' />
                    <input type="text" placeholder='جستجو در مکین' className='text-xs sm:text-sm w-full pr-[40px] h-[40px] bg-[#E4F2FF] rounded-[16px]' />
                </div>
                <div className='flex justify-between xl:w-[700px]'>
                    <nav className="xl:w-[700px] w-[40px] h-[40px] flex items-center xl:justify-between justify-end">
                        <Sheet>
                            <SheetTrigger className="xl:hidden">
                                <button className="hover:bg-gray-400 hover:text-white rounded-md">
                                    <IoMdMenu className="w-[30px] h-[30px]" />
                                </button>
                            </SheetTrigger>
                            <SheetContent className="w-[250px]">
                                <SheetHeader>
                                    <SheetTitle>
                                        <Link to={'/'} className='mt-7 flex w-[100px] gap-[8px] items-center justify-right'>
                                            <img src='/images/makinLogo.png' alt="makin logo" className='w-[34px] h-[34px]' />
                                            <h1 className='text-base'>مــکیــن</h1>
                                        </Link>
                                    </SheetTitle>
                                    <SheetDescription>

                                    </SheetDescription>
                                </SheetHeader>
                                <div className="flex flex-col items-center justify-between w-full ">
                                    <div className="flex gap-7 w-[90%] text-[13px] text-[#73737E] justify-between items-start flex-col">
                                        <NavLink
                                            to={'/'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            خانه
                                        </NavLink>
                                        <NavLink
                                            to={'/courses-category-page'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            دوره‌های آموزشی
                                        </NavLink>
                                        <NavLink
                                            to={'/free-courses-page'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            آموزش‌های رایگان
                                        </NavLink>
                                        <NavLink
                                            to={'/articles-page'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            مقالات
                                        </NavLink>
                                        <NavLink
                                            to={'/about-page'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            درباره مکین
                                        </NavLink>
                                        <NavLink
                                            to={'/shopping-cart-page'}
                                            className={({ isActive, isPending }) =>
                                                isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                            }
                                        >
                                            سبد خرید
                                        </NavLink>
                                    </div>
                                    <div className='w-full flex justify-center items-center mt-5'>
                                        <div className="w-[90%] flex items-center text-sm ">
                                            <Dialog >
                                                <DialogTrigger className="flex gap-[10px] h-6 justify-center items-center">
                                                    <Button>
                                                        <RiUserLine className='w-[16px] h-[16px]' />
                                                        ورود|ثبت نام
                                                    </Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>
                                                        </DialogTitle>
                                                        <DialogDescription>
                                                            <LoginPage setStage1={setStage1} stage1={stage1} />
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                </DialogContent>
                                            </Dialog>
                                        </div>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                        <div className="hidden xl:flex items-center justify-between w-full">
                            <div className="flex gap-[16px] w-[520px] text-[13px] text-[#73737E] justify-between items-center xl:flex-row flex-col">
                                <NavLink
                                    to={'/'}
                                    className={({ isActive, isPending }) =>
                                        isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                    }
                                >
                                    خانه
                                </NavLink>
                                <NavLink
                                    to={'/courses-category-page'}
                                    className={({ isActive, isPending }) =>
                                        isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                    }
                                >
                                    دوره‌های آموزشی
                                </NavLink>
                                <NavLink
                                    to={'/free-courses-page'}
                                    className={({ isActive, isPending }) =>
                                        isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                    }
                                >
                                    آموزش‌های رایگان
                                </NavLink>
                                <NavLink
                                    to={'/articles-page'}
                                    className={({ isActive, isPending }) =>
                                        isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                    }
                                >
                                    مقالات
                                </NavLink>
                                <NavLink
                                    to={'/about-page'}
                                    className={({ isActive, isPending }) =>
                                        isPending ? "" : isActive ? "border-b-[2px] border-[#E85E26] text-[#1C1C22] pb-2 " : "hover:text-[#003355]"
                                    }
                                >
                                    درباره مکین
                                </NavLink>
                            </div>
                            <div className='md:w-[140px] w-[130px] h-10 text-[14px] flex justify-between'>
                                {user.userType == 'user' &&
                                    <>
                                        <Link to={'/favorite-courses-page'} className='h-10 flex items-center hover:text-gray-500'>
                                            <GoHeart className='w-4 h-4' />
                                        </Link>
                                        <Link to={'/received-messages-page'} className='h-10 flex items-center hover:text-gray-500'>
                                            <FaRegBell className='w-4 h-4' />
                                        </Link>
                                    </>
                                }
                                <Link to={'/shopping-cart-page'} className='h-10 flex items-center hover:text-gray-500'>
                                    <RiShoppingCartLine className='w-4 h-4' />
                                </Link>
                                {user.userType == 'user' &&
                                    <Link to={'/student-panel-page'} className='h-10 flex items-center hover:text-gray-500'>
                                        <RiUserLine className='w-4 h-4' />
                                    </Link>
                                }
                                {user.userType != 'user' &&
                                    <div className='h-10 flex items-center'>
                                        <div className='h-5 flex gap-2 mr-[5px] justify-center items-center'>
                                            <p className='text-[14px] h-5 flex justify-center items-center gap-1'>

                                                <Dialog >
                                                    <DialogTrigger className="flex gap-[10px] h-6 justify-center items-center">
                                                        <Button>
                                                            <RiUserLine className='w-[16px] h-[16px]' />
                                                            ورود | ثبت نام
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>
                                                            </DialogTitle>
                                                            <DialogDescription>
                                                                <LoginPage setStage1={setStage1} stage1={stage1} />
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                    </DialogContent>
                                                </Dialog>
                                            </p>
                                        </div>
                                    </div>
                                }
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header;