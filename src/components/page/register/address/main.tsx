import Button from "../../../ui/button/Button";
import Header from "../../../ui/header/Header";
import Input from "../../../ui/input/Input";
import "./main.css";

const RegisterStepAddress = () => {
    return (
        <div className="register_address_wrap">
            <div className="register_address_header_wrap"></div>
            <div className="register_address_input_wrap">
                <Input
                    type="text"
                    name="name"
                    labelText="상호명"
                    placeholder="상호명을 입력해 주세요"
                />
                <Input
                    type="text"
                    name="store_address"
                    labelText="업장 주소"
                    placeholder="상호명을 입력해 주세요"
                />
                <Input
                    type="text"
                    name="store_address_detail"
                    placeholder="상세 주소를 입력해 주세요"
                />
                <div className="register_address_map">
                    <p>주소를 입력해 주세요</p>
                    <p>근처 지도를 보여드릴게요</p>
                </div>
            </div>
            <div className="register_address_button_wrap">
                <Button text="다음으로" />
            </div>
        </div>
    );
};

export default RegisterStepAddress;
