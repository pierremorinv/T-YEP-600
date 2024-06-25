import SearchIcon from "@material-symbols/svg-400/outlined/search-fill.svg?react";
//search bar custom component with search logo to the left and input field to the right

//SearchBar component
interface SearchBarProps {
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="search">
      <div className="search__icon-container">
        <SearchIcon className="search__icon" />
      </div>
      <input
        type="text"
        className="search__input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBar;
