export type Menu = "menu" | "vegetable" | "fruit";

export type MenuItemProps = {
    label: string;
    value: Menu;
    activeMenu: Menu;
    onClick: (menu: Menu) => void;
};

export type Page = "HOME" | "ORDER" | "BASKET" | "USER";

export type RoutePath =
    | "/products"
    | "/products/orderHistory"
    | "/products/basket"
    | "/products/myProfile";

export type PageProps = {
    text: string;
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    value: Page;
    activePage: Page;
    // onClick: (page: Page) => void;
    movePage: () => void;
};

export type Product = {
    id: string;
    name: string;
    price: number;
    category: "VEGETABLE" | "FRUIT";
    image: string;
    stock: number;
};

export type Category = {
    id: number;
    label: string;
    value: "ALL" | "VEGETABLE" | "FRUIT";
};

export type BackPath = { type: "route"; path: "/products" } | { type: "back" };

export type OrderHistoryInfo = {
    id: string;
    date: string;
};

export type SectionItem = {
    title: string;
    onClick: () => void;
};
