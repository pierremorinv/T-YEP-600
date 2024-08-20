import { useState } from "react";
import SearchBar from "~/components/searchBar";

export default function Header() {
  const [searchValue, setSearchValue] = useState("");
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  return (
    <>
      <section className="heroMobile">
        <div className="heroMobile__container">
          <div className="heroMobile__conten margin-boottom-large">
            <h1 className="heroMobile__title title-xl">Hello Dylan !</h1>
          </div>
        </div>
        <div className="heroMobile__search">
          <p className="heroMobile__text text margin-boottom-large">
            Now that you are all set. Let’s make your events extraordinary,
            starting right here!
          </p>
          <SearchBar
            placeholder="Search your event"
            value={searchValue}
            onChange={handleSearch}
          />
        </div>
      </section>

      <section className="heroDesktop">
        <div className="heroDesktop__container">
          <div className="heroDesktop__content">
            <h1 className="heroDesktop__title title-xl title-xl--white">
              Welcome to the event platform
            </h1>
            <p className="heroDesktop__text text text--yellow">
              Find events that interest you and participate in them
            </p>
          </div>
        </div>
        <div className="heroDesktop__search margin-top-medium">
          <SearchBar
            placeholder="Search your event"
            value={searchValue}
            onChange={handleSearch}
          />
        </div>
      </section>
    </>
  );
}
