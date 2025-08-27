import { useEffect, useState } from "react";
import TechCategoryCard from "./CardStack";


export default function CardContainerStack() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
    fetch("/stackdata.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error loading tech categories:", err));
  }, []);



  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 xl:gap-40">
      {categories.map((category) => (
        <TechCategoryCard
          key={category.title}
          title={category.title}
          icon={category.icon}
          technologies={category.technologies}
        />
      ))}
    </div>
  );
}
