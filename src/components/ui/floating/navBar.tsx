import "./navBar.css";
import NavBarButton from "./navBarButton";
import { ReactComponent as Home } from "../../../assets/Home.svg";
import { ReactComponent as Order } from "../../../assets/주문내역.svg";
import { ReactComponent as Basket } from "../../../assets/장바구니.svg";
import { ReactComponent as User } from "../../../assets/User.svg";
import { useNavBar } from "../../../hooks/useNavBar";

const NavBar = () => {
    const { activePage, goProducts, goOrder, goBasket, goUser } = useNavBar();

    return (
        <div className="NavBar_wrap">
            <NavBarButton
                text="홈"
                Icon={Home}
                value="HOME"
                activePage={activePage}
                movePage={goProducts}
            />

            <NavBarButton
                text="주문내역"
                Icon={Order}
                value="ORDER"
                activePage={activePage}
                movePage={goOrder}
            />

            <NavBarButton
                text="장바구니"
                Icon={Basket}
                value="BASKET"
                activePage={activePage}
                movePage={goBasket}
            />

            <NavBarButton
                text="내정보"
                Icon={User}
                value="USER"
                activePage={activePage}
                movePage={goUser}
            />
        </div>
    );
};

export default NavBar;
