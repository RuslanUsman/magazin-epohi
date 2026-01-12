import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout.jsx"

// Публичные страницы
import HomePage from "./pages/HomePage.jsx"
import ProductPage from "./pages/ProductPage.jsx"
import CartPage from "./pages/CartPage.jsx"
import OrdersPage from "./pages/OrdersPage.jsx"
import ProfilePage from "./pages/ProfilePage.jsx"
import ServersPage from "./pages/ServersPage.jsx"
import ChatPage from "./pages/ChatPage.jsx"

// Админ‑панель (новые файлы)
import AdminPage from "./pages/AdminPage.jsx"
import UsersPage from "./admin/UsersPage.jsx"
import UserProfilePage from "./admin/UserProfilePage.jsx"
import ProductsPage from "./admin/ProductsPage.jsx"
import CategoriesPage from "./admin/CategoriesPage.jsx"

// Авторизация
import { AuthProvider } from "./auth/AuthContext.jsx"
import ProtectedRoute from "./auth/ProtectedRoute.jsx"

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          {/* Публичные страницы */}
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/servers" element={<ServersPage />} />
          <Route path="/chat" element={<ChatPage />} />

          {/* Админ‑панель */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Пользователи */}
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <UsersPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users/:id"
            element={
              <ProtectedRoute role="admin">
                <UserProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Категории */}
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute role="admin">
                <CategoriesPage />
              </ProtectedRoute>
            }
          />

          {/* Товары */}
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute role="admin">
                <ProductsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}

export default App
