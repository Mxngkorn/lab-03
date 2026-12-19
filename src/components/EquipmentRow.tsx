import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({ item, onBorrow, onReturn, onRemove }: RowProps) {
  const isAvailable = item.status === "available";
  const statusText = isAvailable
    ? "ว่าง"
    : item.borrowedBy
      ? `${item.borrowedBy}ยืม`
      : "ถูกยืม";

  return (
    <li className={isAvailable ? "row free" : "row busy"}>
      <span>
        {item.name} · {statusText}
      </span>
      {isAvailable ? (
        <button type="button" onClick={() => onBorrow(item.id)}>
          ยืม
        </button>
      ) : (
        <button type="button" onClick={() => onReturn(item.id)}>
          คืน
        </button>
      )}
      <button type="button" onClick={() => onRemove(item.id)}>
        ลบ
      </button>
    </li>
  );
}
