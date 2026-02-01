import { products } from "../../../data/data";
import OrderHistoryCard from "../../ui/order_history_card/order_history_card";
import "./main.css";

const d = new Date();

const today: string = `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;

const OrderHistory = () => {
    return (
        <div className="order_history">
            {products.map((item) =>
                item.id === "1" ? (
                    <OrderHistoryCard id={item.id} date={today} />
                ) : (
                    ""
                )
            )}
        </div>
    );
};

export default OrderHistory;
