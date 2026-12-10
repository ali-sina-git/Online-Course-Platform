import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CoursesCategoryPage from "./pages/CoursesCategoryPage";
import FreeCoursesPage from "./pages/FreeCoursesPage";
import ArticlesPage from "./pages/ArticlesPage";
import AboutPage from "./pages/AboutPage";
import ShoppingCartPage from "./pages/ShoppingCartPage";
import PopularCoursesPage from "./pages/PopularCoursesPage";
import DesignCoursesPage from "./pages/DesignCoursesPage";
import TechnologyCoursesPage from "./pages/TechnologyCoursesPage";
import BusinessCoursesPage from "./pages/BusinessCoursesPage";
import CodingCoursesPage from "./pages/CodingCoursesPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import CourseDetailPage from "./pages/CourseDetailPage";

import { useState } from "react";

//Layout
import DefaultLayout from "./Layout";
import ManagementLayout from "./ManagementLayout";

//User Panel
import StudentPanelPage from "./pages/StudentPanelPage";
import BoughtCoursesPage from "./pages/BoughtCoursesPage";
import TransactionListPage from "./pages/TransactionListPage";
import UserAccountPage from "./pages/UserAccountPage";
import WalletPage from "./pages/WalletPage";
import ReceivedMessagesPage from "./pages/ReceivedMessagesPage";
import CertificatesPage from "./pages/CertificatesPage";
import CommentsPage from "./pages/CommentsPage";
import FavoriteCoursesPage from "./pages/FavoriteCoursesPage";

//Admin Panel
import AdminLoginPage from "./pages/AdminLoginPage";
import MainDashboardPage from "./pages/MainDashboardPage";
import UserManagementPage from "./pages/UserManagementPage";
import UsersBackupPage from "./pages/UserBackupPage";
import CoursesManagementPage from "./pages/CoursesManagementPage";
import ArticleManagementPage from "./pages/ArticleManagementPage";
import TransactionManagementPage from "./pages/TransactionManagementPage";
import CommentsManagementPage from "./pages/CommentsManagementPage";
import CertificatesManagementPage from "./pages/CertificatesManagementPage";

function App() {
  const [userType, setUserType] = useState('None');

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/admin-login-page" element={<AdminLoginPage userType={userType} setUserType={setUserType} />} />
          <Route path="*" element={<div className="text-6xl bg-black text-white  text-center h-screen ">Not found</div>} />
          <Route element={<DefaultLayout userType={userType} setUserType={setUserType} />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses-category-page" element={<CoursesCategoryPage />} />
            <Route path="/free-courses-page" element={<FreeCoursesPage />} />
            <Route path="/articles-page" element={<ArticlesPage />} />
            <Route path="/about-page" element={<AboutPage />} />
            <Route path="/shopping-cart-page" element={<ShoppingCartPage />} />
            <Route path="/popular-courses-page" element={<PopularCoursesPage />} />
            <Route path="/business-courses-page" element={<BusinessCoursesPage />} />
            <Route path="/technology-courses-page" element={<TechnologyCoursesPage />} />
            <Route path="/design-courses-page" element={<DesignCoursesPage />} />
            <Route path="/coding-courses-page" element={<CodingCoursesPage />} />
            <Route path="/article-detail-page" element={<ArticleDetailPage />} />
            <Route path="/course-detail-page" element={<CourseDetailPage />} />
          </Route>
          <Route element={<ManagementLayout userType={userType} setUserType={setUserType} />}>
            {userType == 'user' &&
              <>
                <Route path="/student-panel-page" element={<StudentPanelPage />} />
                <Route path="/bought-courses-page" element={<BoughtCoursesPage />} />
                <Route path="/transaction-list-page" element={<TransactionListPage />} />
                <Route path="/user-account-page" element={<UserAccountPage />} />
                <Route path="/wallet-page" element={<WalletPage />} />
                <Route path="/received-messages-page" element={<ReceivedMessagesPage />} />
                <Route path="/certificates-page" element={<CertificatesPage />} />
                <Route path="/comments-page" element={<CommentsPage />} />
                <Route path="/favorite-courses-page" element={<FavoriteCoursesPage />} />
              </>
            }
            {userType == 'admin' &&
              <>
                <Route path="/main-dashboard-page" element={<MainDashboardPage />} />
                <Route path="/user-management-page" element={<UserManagementPage />} />
                <Route path="/user-backup-page" element={<UsersBackupPage />} />
                <Route path="/courses-management-page" element={<CoursesManagementPage />} />
                <Route path="/article-management-page" element={<ArticleManagementPage />} />
                <Route path="/transaction-management-page" element={<TransactionManagementPage />} />
                <Route path="/comments-management-page" element={<CommentsManagementPage />} />
                <Route path="/certificates-management-page" element={<CertificatesManagementPage />} />
              </>
            }
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
