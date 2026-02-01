import { MenuItemProps } from "../../../utils/type";

const MenuItem = ({ label, value, activeMenu, onClick }: MenuItemProps) => {
    return (
        <li
            className={activeMenu === value ? "ACTIVE" : ""}
            onClick={() => onClick(value)}
        >
            {label}
        </li>
    );
};

export default MenuItem;
