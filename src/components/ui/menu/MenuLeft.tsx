import { useState } from "react";
import { Menu } from "../../../utils/type";
import Logo from "../../../assets/1747641972202 1 (1).svg";
import MenuItem from "./MenuItem";

const MenuLeft = () => {
    const [activeMenu, setActiveMenu] = useState<Menu>("menu");
    return (
        <>
            <div>
                <input type="checkbox" id="check_box" />
                <label htmlFor="check_box">
                    <span></span>
                    <span></span>
                    <span></span>
                </label>
                <div id="side_menu">
                    <img src={Logo} alt="menu_logo" height={30} />
                    <ul>
                        <MenuItem
                            label="메뉴"
                            value="menu"
                            activeMenu={activeMenu}
                            onClick={setActiveMenu}
                        />
                        <MenuItem
                            label="채소"
                            value="vegetable"
                            activeMenu={activeMenu}
                            onClick={setActiveMenu}
                        />
                        <MenuItem
                            label="과일"
                            value="fruit"
                            activeMenu={activeMenu}
                            onClick={setActiveMenu}
                        />
                    </ul>
                </div>
            </div>
            <div>
                <img src={Logo} height={50} alt="Logo" />
            </div>
        </>
    );
};

export default MenuLeft;
