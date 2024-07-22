import React from "react";
import { DatePicker, Portal } from "@ark-ui/react";

interface DatePickerComponentProps {
  selectedDate: Date | null;
  onDateChange: (date: Date | null) => void;
  selectionMode?: "single" | "range";
}
function formatDateToISO(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-indexed in JS
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}T00:00:00.000Z`;
}
const DatePickerComponent: React.FC<DatePickerComponentProps> = ({
  selectedDate,
  onDateChange,
  selectionMode = "single",
}) => {
  const handleValueChange = (e: any) => {
    const dateStr = e.valueAsString[0];
    if (dateStr) {
      const date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        onDateChange(date);
      } else {
        onDateChange(null);
      }
    } else {
      onDateChange(null);
    }
  };

  return (
    <DatePicker.Root
      selectionMode={selectionMode}
      onValueChange={handleValueChange}
      className="root"
      //value={selectedDate ? [formatDateToISO(selectedDate)] : []}
    >
      <DatePicker.Control className="control">
        <DatePicker.Input className="input" />
        <DatePicker.Trigger className="trigger">📅</DatePicker.Trigger>
        <DatePicker.ClearTrigger className="clear-trigger">
          Clear
        </DatePicker.ClearTrigger>
      </DatePicker.Control>
      <Portal>
        <DatePicker.Positioner className="positioner">
          <DatePicker.Content className="content">
            <DatePicker.YearSelect className="year-select" />
            <DatePicker.MonthSelect className="month-select" />
            <DatePicker.View view="day" className="view">
              <DatePicker.Context>
                {(datePicker) => (
                  <>
                    <DatePicker.ViewControl className="view-control">
                      <DatePicker.PrevTrigger className="prev-trigger">
                        Prev
                      </DatePicker.PrevTrigger>
                      <DatePicker.ViewTrigger className="view-trigger">
                        <DatePicker.RangeText />
                      </DatePicker.ViewTrigger>
                      <DatePicker.NextTrigger className="next-trigger">
                        Next
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table className="table">
                      <DatePicker.TableHead className="table-head">
                        <DatePicker.TableRow className="table-row">
                          {datePicker.weekDays.map((weekDay, id) => (
                            <DatePicker.TableHeader
                              key={id}
                              className="table-header"
                            >
                              {weekDay.short}
                            </DatePicker.TableHeader>
                          ))}
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody className="table-body">
                        {datePicker.weeks.map((week, id) => (
                          <DatePicker.TableRow key={id} className="table-row">
                            {week.map((day, id) => (
                              <DatePicker.TableCell
                                key={id}
                                value={day}
                                className="table-cell"
                              >
                                <DatePicker.TableCellTrigger className="table-cell-trigger">
                                  {day.day}
                                </DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            ))}
                          </DatePicker.TableRow>
                        ))}
                      </DatePicker.TableBody>
                    </DatePicker.Table>
                  </>
                )}
              </DatePicker.Context>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </Portal>
    </DatePicker.Root>
  );
};

export default DatePickerComponent;
