import { PageProps } from "../../../utils/type";
import "./navBar.css";

const NavBarButton = ({
    text,
    Icon,
    value,
    activePage,
    // onClick,
    movePage,
}: PageProps) => {
    return (
        <div
            className="button_page"
            onClick={() => {
                // onClick(value);
                movePage();
            }}
        >
            <div>
                <Icon
                    className={`icon ${activePage === value ? "active" : ""}`}
                />
            </div>
            <div
                className={`button_page_label ${
                    activePage === value ? "active" : ""
                }`}
            >
                {text}
            </div>
        </div>
    );
};

export default NavBarButton;
