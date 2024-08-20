import { useRef, useState } from "react";

export interface CategorieType {
  id: number;
  name: string;
  image: string;
}

//exemple cateogires array

const categories: CategorieType[] = [
  {
    id: 1,
    name: "Sport",
    image:
      "https://img.freepik.com/photos-gratuite/outils-sport_53876-138077.jpg",
  },
];

//interface accept function to change cateoghrie in the parent element
interface CategoriesEventProps {
  setCategorieChoosen: (categorie: string) => void;
}

export default function CategoriesEvent({
  setCategorieChoosen,
}: CategoriesEventProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDragging = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (containerRef.current) {
      setStartX(e.pageX - containerRef.current.offsetLeft);
      setScrollLeft(containerRef.current.scrollLeft);
    }
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const onDragging = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="categories margin-top-large ">
      <h3 className="categories__title title-l">Explore Categories</h3>
      <div
        className="categories__container margin-top-large"
        ref={containerRef}
        onMouseDown={startDragging}
        onMouseLeave={stopDragging}
        onMouseUp={stopDragging}
        onMouseMove={onDragging}
      >
        {categories.map((categorie) => (
          <div
            key={categorie.id}
            className="categories__card"
            onClick={() => setCategorieChoosen(categorie.name)}
          >
            <img
              src={categorie.image}
              alt={categorie.name}
              className="categories__image"
            />
            <p className="categories__name text text--align-center margin-top-medium">
              {categorie.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
