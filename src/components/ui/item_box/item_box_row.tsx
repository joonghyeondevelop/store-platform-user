import frame from "../../../assets/123.svg";
import "./item_box_row.css";

const ItemBox = ({
    label,
    onClick,
}: {
    label: string;
    onClick: () => void;
}) => {
    return (
        <div className="item_row" onClick={onClick}>
            <span className="item_row_label">{label}</span>
            <img src={frame} alt="이동하기 이미지" />
        </div>
    );
};

export default ItemBox;
