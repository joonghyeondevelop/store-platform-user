import "./order_history_card.css";
import { OrderHistoryInfo } from "../../../utils/type";
import usePageMove from "../../../hooks/usePageMove";
import { products } from "../../../data/data";

const OrderHistoryCard = ({ id, date }: OrderHistoryInfo) => {
    const movePage = usePageMove();
    const orderProducts = products.find((item) => item.id === id);
    return (
        <>
            <div className="order_card">
                <div className="card_header">
                    <div className="card_header_body">
                        <div className="order_status">주문 확인 중</div>
                        <div>{date} 결제</div>
                    </div>
                    <div
                        onClick={() =>
                            movePage(`/products/orderHistoryDetail/${id}`)
                        }
                    >{`>`}</div>
                </div>
                <div className="card_body">
                    <div>
                        <img
                            src={orderProducts?.image}
                            alt="상품 대표 이미지"
                            width={80}
                            height={80}
                        />
                    </div>
                    <div>
                        <div>{orderProducts?.name}</div>
                        <div className="card_product_wrap">
                            <div>100,000원</div>
                            <div>1개</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderHistoryCard;
