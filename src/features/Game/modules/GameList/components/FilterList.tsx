import type { ReactElement } from "react";

interface FilterListProps {
  title: string;
  field: "genre" | "status";
  options: Array<string>;
  selectedValues: Array<string>;
  onSelect: (field: "genre" | "status", value: string | null) => void;
}

function FilterList({
  title,
  field,
  options,
  selectedValues,
  onSelect,
}: FilterListProps): ReactElement {
  // ไม่มีค่าที่เลือกหมายถึง All
  const isAllSelected: boolean = selectedValues.length === 0;

  return (
    <section>
      <p className="mb-2 font-semibold text-primary">{title}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={isAllSelected}
          className={
            isAllSelected
              ? "rounded border border-primary bg-primary px-3 py-1 text-sm text-white"
              : "rounded border border-accent/40 px-3 py-1 text-sm text-primary"
          }
          onClick={() => onSelect(field, null)}
        >
          All
        </button>
        {options.map((option: string): ReactElement => {
          // เทียบแบบไม่สนตัวพิมพ์เล็กใหญ่ เพื่อให้ค่า URL และ option ตรงกัน
          const isSelected: boolean = selectedValues.some(
            (value: string): boolean => value.toLowerCase() === option.toLowerCase(),
          );

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              className={
                isSelected
                  ? "rounded border border-primary bg-primary px-3 py-1 text-sm text-white"
                  : "rounded border border-accent/40 px-3 py-1 text-sm text-primary"
              }
              onClick={() => onSelect(field, option)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export { FilterList };
