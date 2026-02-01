import usePageMove from "../../../hooks/usePageMove";
import { Product } from "../../../utils/type";
import "./Card.css";

const Card = ({ id, image, name, price, stock }: Product) => {
    const nav = usePageMove();

    return (
        <div
            className="product_wrap"
            onClick={() => {
                nav(`/products/${id}`);
            }}
        >
            <div className="product">
                <img src={image} alt={name} />
            </div>
            <p>{name}</p>
            <p>{price}원</p>
            <p>남은 갯수 : {stock}개</p>
        </div>
    );
};

export default Card;
