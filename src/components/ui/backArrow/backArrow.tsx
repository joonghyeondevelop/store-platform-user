import { BackPath } from "../../../utils/type";
import "./backArrow.css";
import { useNavigate } from "react-router-dom";

type Props = {
    to: BackPath;
};

const BackArrow = ({ to }: Props) => {
    const nav = useNavigate();

    const handleBack = () => {
        if (to.type === "back") {
            nav(-1);
        } else {
            nav(to.path);
        }
    };

    return (
        <div onClick={handleBack} className="backArrow">
            ←
        </div>
    );
};

export default BackArrow;
