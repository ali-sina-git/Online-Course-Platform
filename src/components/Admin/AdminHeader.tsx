import { Link } from "react-router-dom";
import { IoMoonOutline } from "react-icons/io5";
import { FaRegBell } from "react-icons/fa6";

const AdminHeader = () => {
    return (
        <div className="flex justify-center w-full h-[72px] fixed bg-white shadow-md z-10">
            <div className="w-[90%] flex items-center justify-between">
                <p className="text-lg font-semibold">پنل مدیریت</p>
                <div className="flex gap-5 itesm-center">
                    <Link to={'/shopping-cart-page'} className='h-10 flex items-center hover:text-gray-500'>
                        <IoMoonOutline className='w-4 h-4' />
                    </Link>
                    <Link to={'comments-management-page'} className='h-10 flex items-center hover:text-gray-500'>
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

export default AdminHeader;