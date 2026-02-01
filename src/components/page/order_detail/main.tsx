import "./main.css";
import BackArrow from "../../ui/backArrow/backArrow";
import { useParams } from "react-router-dom";
import { products } from "../../../data/data";

const OrderHistoryDetail = () => {
    const params = useParams();

    const orderProduct = products.find((item) => item.id === params.id);

    return (
        <div className="order_history_detail_wrap">
            <div className="order_history_detail_header">
                <div>
                    <BackArrow to={{ type: "back" }} />
                </div>
            </div>
            <div className="order_history_detail_info">
                <div>
                    <div className="order_history_detail_info_header">
                        <div>주문 확인 중</div>
                        <div>25.05.28 결제</div>
                    </div>
                    <div className="order_history_detaiL_card_wrap">
                        <div className="order_history_detaiL_card">
                            <div>
                                <img
                                    src={orderProduct?.image}
                                    alt="상품 대표 이미지"
                                    width={80}
                                    height={80}
                                />
                            </div>
                            <div>
                                <div>{orderProduct?.name}</div>
                                <div>
                                    <div>가격</div>
                                    <div>개수</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="order_history_detail_address">
                <div>
                    <div className="order_history_detail_address_header">
                        배송 정보
                    </div>
                    <div className="order_history_detail_address_body">
                        주소지
                    </div>
                </div>
            </div>
            <div className="order_history_detail_payment">
                <div>
                    <div className="order_history_detail_payment_header">
                        결제 정보
                    </div>
                    <div>
                        <div className="order_history_detail_product_price">
                            <div>상품 금액</div>
                            <div>12,414,124원</div>
                        </div>
                        <div className="order_history_detail_delivery_price">
                            <div>배송비</div>
                            <div>6,000원</div>
                        </div>
                    </div>
                    <div>
                        <div className="order_history_detail_total_price">
                            <div>총 결제 금액</div>
                            <div>12,420,124원</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderHistoryDetail;
