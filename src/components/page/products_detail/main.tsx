import { Navigate, useParams } from "react-router-dom";
import Header from "../../ui/header/Header";
import "./main.css";
import { products } from "../../../data/data";
import search from "../../../assets/돋보기.svg";
import Button from "../../ui/button/Button";

const ProductDetailPage = () => {
    const { id } = useParams();

    const product = products.find((item) => item.id === id);

    if (!product) {
        return <Navigate to="/products" replace />;
    }

    return (
        <>
            <div className="detail_layout">
                <div>
                    <div className="header_detail">
                        <Header text="" type="YES" />
                        <img src={search} alt="" />
                    </div>
                    <div className="detail_wrap">
                        <div className="detail_product">
                            <div className="detail_product_img">
                                <div className="product_img_list">1/1</div>
                                <img
                                    className="detail_img"
                                    src={product.image}
                                    alt={product.name}
                                    width={400}
                                    height={400}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="detail_product_info">
                                <div>{product.name}</div>
                                <div>{product.price}원</div>
                            </div>
                        </div>
                        <div>
                            <div className="detail_product_descrition">
                                <div>상품 설명</div>
                                <div>{product.price}원</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="detail_button_wrap">
                    <div>
                        <Button text="장바구니" basket="YES" />
                    </div>
                    <div>
                        <Button text="주문하기" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetailPage;
