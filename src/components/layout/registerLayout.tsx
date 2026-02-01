import { Outlet } from "react-router-dom";
import Header from "../ui/header/Header";

const RegisterLayout = () => {
    return (
        <div className="register_wrap">
            <Header text="스텝1" type="NO" />
            <div>스텝바 넣을 예정</div>
            <Outlet />
        </div>
    );
};

export default RegisterLayout;
