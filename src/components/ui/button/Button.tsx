import "./Button.css";
import usePageMove from "../../../hooks/usePageMove";

type ButtonProps = {
    text: string;
    move?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    disabled?: boolean;
    type?: "button" | "submit";
    basket?: "YES" | "NO";
};

const Button = ({
    text,
    move,
    onClick,
    disabled,
    type = "button",
    basket,
}: ButtonProps) => {
    const movePage = usePageMove();

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        onClick?.(e); // 1) 사용자 로직 실행
        if (e.defaultPrevented) return; // 사용자가 막으면 이동 안 함
        if (move) movePage(move); // 2) move가 있으면 이동
    };

    return (
        <div className="button_wrap">
            <button
                type={type}
                className={`button_style ${basket === "YES" ? "basket" : ""}`}
                onClick={handleClick}
                disabled={disabled}
            >
                {text}
            </button>
        </div>
    );
};

export default Button;
