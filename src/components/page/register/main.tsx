import usePageMove from "../../../hooks/usePageMove";
import Button from "../../ui/button/Button";
import Header from "../../ui/header/Header";
import Input from "../../ui/input/Input";
import "./main.css";

const RegisterPage = () => {
    const movePage = usePageMove();

    return (
        <div className="register_wrap">
            <div className="register_input_wrap">
                <Input
                    type="text"
                    labelText="사용자 이름"
                    placeholder="이름을 입력해 주세요"
                    name="name"
                />
                <Input
                    type="email"
                    labelText="이메일 주소"
                    placeholder="이메일 주소를 입력해 주세요"
                    name="email"
                />
                <Input
                    type="password"
                    labelText="비밀번호"
                    placeholder="비밀번호를 입력해 주세요"
                    name="password"
                />
                <span className="notice_text">
                    - 비밀번호는 8자리 이상으로 입력해 주세요
                </span>
                <div className="register_button_wrap">
                    <p>
                        <span className="already_user">이미 회원이신가요?</span>
                        <span
                            className="login_text"
                            onClick={() => movePage("/login")}
                        >
                            로그인 하기
                        </span>
                    </p>
                    <Button text="다음으로" move="/register/phone" />
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
