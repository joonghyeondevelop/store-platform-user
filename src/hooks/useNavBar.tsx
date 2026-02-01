import { useLocation, useNavigate } from "react-router-dom";
import { Page } from "../utils/type";

const getActivePageFromPath = (path: string): Page => {
    if (path.startsWith("/products/orderHistory")) return "ORDER";
    if (path.startsWith("/products/basket")) return "BASKET";
    if (path.startsWith("/products/myProfile")) return "USER";
    if (path.startsWith("/products")) return "HOME";

    return "HOME";
};

export const useNavBar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const activePage = getActivePageFromPath(location.pathname);

    return {
        activePage,
        goProducts: () => navigate("/products"),
        goOrder: () => navigate("/products/orderHistory"),
        goBasket: () => navigate("/products/basket"),
        goUser: () => navigate("/products/myProfile"),
    };
};
