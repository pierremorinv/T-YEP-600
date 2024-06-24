import { ChevronDownIcon } from "lucide-react";
import { Portal, Select } from "@ark-ui/react";
import Check from "@material-symbols/svg-400/outlined/check.svg?react";

export const SelectList = () => {
  const items = ["React", "Solid", "Vue"];
  return (
    <Select.Root items={items}>
      <Select.Label>Framework</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText
            placeholder="Select a Framework"
            className="selectList"
          />
          <Select.Indicator>
            <ChevronDownIcon />
          </Select.Indicator>
        </Select.Trigger>
        <Select.ClearTrigger>Clear</Select.ClearTrigger>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            <Select.ItemGroup className="selectList">
              <Select.ItemGroupLabel>Frameworks</Select.ItemGroupLabel>
              {items.map((item) => (
                <Select.Item
                  className="selectList__item"
                  key={item}
                  item={item}
                >
                  <Select.ItemText>{item} </Select.ItemText>
                  <Select.ItemIndicator>
                    <Check className="selectList__item__icon" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.ItemGroup>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  );
};
