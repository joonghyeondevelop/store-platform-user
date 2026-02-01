import "./main.css";
import BasketCard from "../../ui/basket_card/basket_card";
import Checkbox from "../../ui/checkbox/checkbox";
import MenuBar from "../../ui/menu/Menu";

const Basket = () => {
    return (
        <div className="basket_wrap">
            <MenuBar />
            <div className="basket_checkbox_header">
                <div>
                    <div>
                        <Checkbox id="checkAll" label="전체선택" />
                    </div>
                </div>
                <div className="delete_list">선택삭제</div>
            </div>
            <div className="basket_card_wrap">
                <BasketCard />
            </div>
        </div>
    );
};

export default Basket;
