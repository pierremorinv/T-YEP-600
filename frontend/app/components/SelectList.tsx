import { Portal, Select } from "@ark-ui/react";
import Check from "@material-symbols/svg-400/outlined/check.svg?react";
import ArrowDown from "@material-symbols/svg-400/outlined/keyboard_arrow_down-fill.svg?react";

interface SelectListProps {
  items: string[];
  listName?: string;
  onSelect: (value: string) => void;
  selectedValue: string; // Change to string
}

export const SelectList = ({
  items,
  listName,
  onSelect,
  selectedValue,
}: SelectListProps) => {
  return (
    <>
      <Select.Root
        items={items}
        className="select"
        value={[selectedValue]}
        onValueChange={(detail) => onSelect(detail.value[0])}
      >
        <Select.Label className="select__label text">{listName}</Select.Label>
        <Select.Control className="select__control">
          <Select.Trigger className="select__trigger">
            <Select.ValueText
              className="select__trigger__text text"
              placeholder={listName || "Select a Framework"}
            />

            <ArrowDown className="select__trigger__icon" />
          </Select.Trigger>
          <Select.ClearTrigger className="select__trigger__clear">
            Clear
          </Select.ClearTrigger>
        </Select.Control>
        <Portal>
          <Select.Positioner className="select__portal">
            <Select.Content className="select__portal__content">
              <Select.ItemGroup className="select__portal__list">
                {items.map((item: string) => (
                  <Select.Item
                    className="select__portal__list__item"
                    key={item}
                    item={item}
                  >
                    <Select.ItemText className="select__portal__list__item__text">
                      {item}{" "}
                    </Select.ItemText>
                    <Select.ItemIndicator>
                      <Check className="select__portal__list__item__icon" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.ItemGroup>
            </Select.Content>
          </Select.Positioner>
        </Portal>
        <Select.HiddenSelect />
      </Select.Root>
    </>
  );
};
