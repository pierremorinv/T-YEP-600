import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
  return (
    <div className="checkbox">
      <label className="checkbox__input-container">
        <input
          type="checkbox"
          className="checkbox__input"
          checked={checked}
          onChange={onChange}
        />
        <span className="checkbox__checkmark"></span>
      </label>
      <span className="checkbox__label">{label}</span>
    </div>
  );
};

export default Checkbox;
