import "./input.css";

const Input = ({
    type,
    name,
    value,
    labelText,
    placeholder,
    onChange,
}: {
    type: string;
    name: string;
    value?: string;
    labelText?: string | React.ReactNode;
    placeholder?: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
}) => {
    const handleValue: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        onChange?.(e);
    };
    return (
        <div className="input_wrap">
            <label className="label">{labelText}</label>
            <input
                type={type}
                name="name"
                value={value}
                className="input"
                placeholder={placeholder}
                onChange={handleValue}
            />
        </div>
    );
};

export default Input;
