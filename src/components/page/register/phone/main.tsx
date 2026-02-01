import { useEffect, useState } from "react";
import Button from "../../../ui/button/Button";
import Header from "../../../ui/header/Header";
import Input from "../../../ui/input/Input";
import "./main.css";
import usePageMove from "../../../../hooks/usePageMove";

type Step = "PHONE" | "CODE" | "ADDRESS";

const RegisterStepPhone = () => {
    const [step, setStep] = useState<Step>("PHONE");
    const [phoneNum, setPhoneNum] = useState<string>("");

    const movePage = usePageMove();
    return (
        <div className="register_phone_wrap">
            <div className="register_phone_header">
                <div className="register_phone_input_wrap">
                    {step === "PHONE" && (
                        <Input
                            type="phone"
                            name="phone"
                            labelText="전화번호"
                            placeholder="010-0000-0000"
                            value={phoneNum}
                            onChange={(e) => setPhoneNum(e.target.value)}
                        />
                    )}
                    {step === "CODE" && (
                        <Input
                            type="text"
                            name="code"
                            labelText={
                                <>
                                    입력하신 연락처로 인증번호가 전송되었습니다
                                    <br />
                                    6자리 인증 코드를 아래에 입력해 주세요
                                </>
                            }
                        />
                    )}
                </div>
            </div>
            <div className="register_phone_button_wrap">
                <Button
                    text="다음으로"
                    onClick={() => {
                        if (step === "PHONE") {
                            setStep("CODE");
                        } else if (step === "CODE") {
                            movePage("/register/address");
                        }
                    }}
                />
            </div>
        </div>
    );
};

export default RegisterStepPhone;
