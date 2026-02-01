import { Outlet } from "react-router-dom";
import NavBar from "../ui/floating/navBar";
import MenuBar from "../ui/menu/Menu";
import "./mainLayout.css";

const MainLayout = () => {
    return (
        <>
            <div className="menu_bar">
                <MenuBar />
            </div>
            <div className="main_content">
                <Outlet />
            </div>
            <NavBar />
        </>
    );
};

export default MainLayout;
