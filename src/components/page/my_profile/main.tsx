import SettingItem from "../../ui/setting_item/setting_item";
import "./main.css";

const MyProfile = () => {
    const willChange = () => {
        console.log(1);
    };

    return (
        <div className="profile_page">
            <div>
                <div>
                    안녕하세요 <br /> <span className="nickname">닉네임</span>님
                </div>
                <p className="change_business_info">업장 정보 변경</p>
            </div>
            <div>
                <SettingItem
                    header={"고객센터"}
                    items={[
                        { title: "카카오톡 문의하기", onClick: willChange },
                    ]}
                />
                <SettingItem
                    header={"약관 및 정책"}
                    items={[
                        { title: "서비스 이용약관", onClick: willChange },
                        { title: "개인정보처리방침", onClick: willChange },
                    ]}
                />
                <SettingItem
                    header={"계정 설정"}
                    items={[
                        { title: "로그아웃", onClick: willChange },
                        { title: "탈퇴하기", onClick: willChange },
                    ]}
                />
            </div>
        </div>
    );
};
export default MyProfile;
