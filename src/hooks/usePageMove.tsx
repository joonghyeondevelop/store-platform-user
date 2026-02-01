import { useNavigate } from "react-router-dom";
import { RoutePath } from "../utils/type";

const usePageMove = () => {
    const nav = useNavigate();
    const pageMove = (pageParam: string | RoutePath) => {
        nav(pageParam);
    };

    return pageMove;
};

export default usePageMove;
