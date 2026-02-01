import "./checkbox.css";

const Checkbox = ({ id, label }: { id: string; label?: string }) => {
    return (
        <>
            <div className="control-container">
                <input type="checkbox" id={id} className="screen-reader" />
                <div className="label-box">
                    <span className="check-icon" aria-hidden="true"></span>
                    <label htmlFor={id} className={`checkbox_label label_text`}>
                        {label}
                    </label>
                </div>
            </div>
        </>
    );
};

export default Checkbox;
