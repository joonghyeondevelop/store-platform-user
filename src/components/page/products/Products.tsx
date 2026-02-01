import { products } from "../../../data/data";
import Card from "../../ui/Card/Card";

const Products = () => {
    return (
        <>
            {products.map((item) => (
                <Card
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    price={item.price}
                    stock={item.stock}
                    image={item.image}
                    category={item.category}
                />
            ))}
        </>
    );
};

export default Products;
