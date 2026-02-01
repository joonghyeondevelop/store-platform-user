import "./header.css";
import BackArrow from "../backArrow/backArrow";
import Search from "../search/search";

type Type = "YES" | "NO";
type Search = "YES" | "NO";

const Header = ({
    text,
    type,
    search,
}: {
    text: string;
    type: Type;
    search?: Search;
}) => {
    return (
        <div className="header_wrap">
            {type === "YES" ? <BackArrow to={{ type: "back" }} /> : null}
            <div className="header_style">
                <div className="header">{text}</div>
            </div>
            {search === "YES" ? <Search /> : null}
        </div>
    );
};

export default Header;
