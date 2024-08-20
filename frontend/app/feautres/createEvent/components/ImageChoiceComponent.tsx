import ArrowaBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { Link } from "@remix-run/react";
import { useEventContext } from "../context/event-context";

export default function ImageChoiceComponent() {
  const { setImage } = useEventContext();

  const hanldeFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImage(e.target.files[0]);
    }
  };

  return (
    <section className="image-choice">
      <div className="event-steps__header">
        {/* arrow back */}
        <ArrowaBack className="event-steps__header__icon" />
        <h3 className="event-steps__header__title title-m ">
          1 OF 4 : Choose an Image
        </h3>
      </div>
      <div className="image-choice__body margin-top-large ">
        <div className="image-choice__upload ">
          <h4 className="image-choice__upload__title title-m">
            Upload an Image
          </h4>
          <input
            type="file"
            id="file-upload"
            accept="image/*"
            className="image-choice__upload__input"
            onChange={hanldeFileChange}
          />
          <label
            htmlFor="file-upload"
            className="image-choice__upload__input__label btn margin-top-medium"
          >
            Choisir un fichier
          </label>
        </div>
        <div className="image-choice__default-image margin-top-large">
          <h4 className="image-choice__default-image__title title-m">
            Choose a Default Image
          </h4>
          <div className="image-choice__default-image__container margin-top-large">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s"
              alt="default"
              className="image-choice__default-image__image"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s"
              alt="default"
              className="image-choice__default-image__image"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s"
              alt="default"
              className="image-choice__default-image__image"
            />
          </div>
        </div>
        <Link
          to={"/create-event/event-details"}
          className="btn margin-top-large image-choice__next-btn"
        >
          Next
        </Link>
      </div>
    </section>
  );
}
