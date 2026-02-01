import "./Menu.css";
import BackArrow from "../backArrow/backArrow";
import Search from "../search/search";
import MenuLeft from "./MenuLeft";
import MenuRight from "./MenuRight";
import { useLocation } from "react-router-dom";

const MenuBar = () => {
    const location = useLocation();

    let content;

    if (location.pathname === "/products") {
        content = <MenuRight />;
    } else if (location.pathname === "/products/myProfile") {
        content = "";
    } else {
        content = <Search />;
    }

    return (
        <div className="menu_wrap">
            <div className="menu_left">
                {location.pathname === "/products" ? (
                    <MenuLeft />
                ) : (
                    <BackArrow to={{ type: "route", path: "/products" }} />
                )}
            </div>
            <div className="menu_right">{content}</div>
        </div>
    );
};

export default MenuBar;
