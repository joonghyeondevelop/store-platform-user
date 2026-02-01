import "./main.css";
import Logo from "../../../assets/nomarginLogo.png";
import Button from "../../ui/button/Button";
import usePageMove from "../../../hooks/usePageMove";

const MainPage = () => {
    const movePage = usePageMove();
    return (
        <div className="main_wrap">
            <div className="img_wrap">
                <img src={Logo} width={"90px"} height={"90px"} />
            </div>
            <div className="main_button_wrap">
                <Button text="시작하기" move="register" />
                <div className="text_wrap">
                    <p className="forget_password_text_wrap">
                        <span className="already_user">이미 회원이신가요?</span>
                        <span
                            className="login_text"
                            onClick={() => movePage("/login")}
                        >
                            로그인 하기
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MainPage;
