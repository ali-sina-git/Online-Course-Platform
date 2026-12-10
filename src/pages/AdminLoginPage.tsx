import AdminLogin from "@/features/AdminLogin/AdminLogin"

const AdminLoginPage = (user: any) => {
    return (
        <div>
            <AdminLogin userType={user.userType} setUserType={user.setUserType} />
        </div>
    )
}

export default AdminLoginPage;