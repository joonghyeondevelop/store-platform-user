import Checkbox from "../checkbox/checkbox";
import "./basket_card.css";

const BasketCard = () => {
    return (
        <div className="basket_card">
            <div className="basket_card_info_wrap">
                <div>
                    <div className="basket_card_info">
                        <div>
                            <Checkbox id="check" />
                        </div>
                        <div>
                            <img
                                src="https://picsum.photos/seed/carrot/1200/1200"
                                alt=""
                                width={80}
                                height={80}
                            />
                        </div>
                        <div>
                            <div>상품명</div>
                            <div>가격</div>
                        </div>
                    </div>
                </div>
                <div className="basket_card_count_button">
                    <div>-</div>
                    <div>1</div>
                    <div>+</div>
                </div>
            </div>
            <div className="basket_card_payment_wrap">
                <div>
                    <div>총 선택 상품 금액</div>
                    <div>상품개수 * 가격</div>
                </div>
                <div>
                    <div>총 배송비</div>
                    <div>3,000원</div>
                </div>
                <div>
                    <div>총 결제 금액</div>
                    <div>배송비 + 총 상품 금액</div>
                </div>
            </div>
        </div>
    );
};

export default BasketCard;
