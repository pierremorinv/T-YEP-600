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
  {
    id: 2,
    name: "Music",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
  {
    id: 3,
    name: "Food",
    image:
      "https://www.eatingwell.com/thmb/m5xUzIOmhWSoXZnY-oZcO9SdArQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg",
  },
];

export default function CategoriesEvent() {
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
          <div key={categorie.id} className="categories__card">
            <img
              src={categorie.image}
              alt={categorie.name}
              className="categories__image"
            />
            <p className="categories__name text text--align-center margin-top-medium">{categorie.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
