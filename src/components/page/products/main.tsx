import { Outlet, useLocation } from "react-router-dom";
import CategoryList from "../../ui/categoryBar/Category";
import "./main.css";

const ProductsPage = () => {
    const location = useLocation();

    return (
        <div className="products">
            <div>
                {location.pathname === "/products" ? <CategoryList /> : ""}
            </div>
            <div className="products_scroll">
                <Outlet />
            </div>
        </div>
    );
};

export default ProductsPage;
