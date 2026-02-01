import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainPage from "./components/page/home/main";
import LoginPage from "./components/page/login/main";
import RegisterPage from "./components/page/register/main";
import RegisterStepPhone from "./components/page/register/phone/main";
import RegisterStepAddress from "./components/page/register/address/main";
import RegisterLayout from "./components/layout/registerLayout";
import MainLayout from "./components/layout/mainLayout";
import AuthLayout from "./components/layout/authLayout";
import ProductsPage from "./components/page/products/main";
import Products from "./components/page/products/Products";
import Basket from "./components/page/basket/main";
import MyProfile from "./components/page/my_profile/main";
import ProductDetailPage from "./components/page/products_detail/main";
import OrderHistory from "./components/page/order_history/main";
import OrderHistoryDetail from "./components/page/order_detail/main";

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    {/* 메인 영역 */}
                    <Route path="/" element={<MainPage />} />
                    <Route element={<MainLayout />}>
                        <Route path="/products" element={<ProductsPage />}>
                            <Route index element={<Products />} />
                            <Route
                                path="orderHistory"
                                element={<OrderHistory />}
                            />
                            <Route path="myProfile" element={<MyProfile />} />
                        </Route>
                    </Route>
                    <Route path="/products/basket" element={<Basket />} />
                    <Route
                        path="/products/orderHistoryDetail/:id"
                        element={<OrderHistoryDetail />}
                    />
                    <Route
                        path="/products/:id"
                        element={<ProductDetailPage />}
                    />

                    {/* 인증 영역 */}
                    <Route element={<AuthLayout />}>
                        <Route path="/login" element={<LoginPage />} />

                        <Route path="/register" element={<RegisterLayout />}>
                            <Route index element={<RegisterPage />} />
                            <Route
                                path="phone"
                                element={<RegisterStepPhone />}
                            />
                            <Route
                                path="address"
                                element={<RegisterStepAddress />}
                            />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
