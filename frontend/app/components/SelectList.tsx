import { Portal, Select } from "@ark-ui/react";
import Check from "@material-symbols/svg-400/outlined/check.svg?react";

interface SelectListProps {
  items: string[];
  listName?: string;
}

export const SelectList = ({ items, listName }: SelectListProps) => {
  return (
    <>
      <Select.Root items={items} className="select">
        <Select.Control className="select__container">
          <Select.Trigger className="select__value">
            <Select.ValueText placeholder={listName || "Select a Framework"} />
          </Select.Trigger>
          <Select.ClearTrigger className="select__clear">
            Clear
          </Select.ClearTrigger>
        </Select.Control>
        <Portal>
          <Select.Positioner className="select__portal">
            <Select.Content>
              <Select.ItemGroup className="select__list">
                {items.map((item: string) => (
                  <Select.Item
                    className="select__list__item"
                    key={item}
                    item={item}
                  >
                    <Select.ItemText>{item} </Select.ItemText>
                    <Select.ItemIndicator>
                      <Check className="select__list__item__icon" />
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
