import { SectionItem } from "../../../utils/type";
import ItemBox from "../item_box/item_box_row";
import "./setting_item.css";

type SectionCardProps = {
    header: string;
    items: SectionItem[];
};

const SettingItem = ({ header, items }: SectionCardProps) => {
    return (
        <div className="section_card">
            <div className="section_header">{header}</div>
            <div className="section_list">
                {items.map((item) => (
                    <ItemBox
                        key={item.title}
                        label={item.title}
                        onClick={item.onClick}
                    />
                ))}
            </div>
        </div>
    );
};

export default SettingItem;
