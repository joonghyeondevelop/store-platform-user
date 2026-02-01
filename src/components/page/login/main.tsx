import Button from "../../ui/button/Button";
import Header from "../../ui/header/Header";
import Input from "../../ui/input/Input";
import "./main.css";

const LoginPage = () => {
    return (
        <div className="login_main_wrap">
            <Header text="로그인" type="YES" />
            <div className="label_style">
                <Input
                    type="email"
                    name="uid"
                    labelText="이메일 주소"
                    placeholder="이메일 주소를 입력해 주세요"
                />
                <Input
                    type="password"
                    name="upw"
                    labelText="비밀번호"
                    placeholder="비밀번호를 입력해 주세요"
                />
            </div>
            <div>
                <span className="forget_password">비밀번호를 잊으셨나요?</span>
            </div>
            <div className="login_button_wrap">
                <Button text="로그인하기" />
            </div>
        </div>
    );
};

export default LoginPage;
