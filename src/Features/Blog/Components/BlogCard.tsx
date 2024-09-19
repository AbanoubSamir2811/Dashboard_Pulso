import { Card } from "flowbite-react";
import { useEffect } from "react";

export function BlogCard({
  title,
  content,
  image,
  onClick,
}: {
  title: string;
  content: string;
  image: string;
  onClick: VoidFunction;
}) {
  useEffect(()=>{
    console.log(image)
    console.log(image)
  },[])
  return (
    <Card
      onClick={onClick}
      className="max-w-sm h-auto cursor-pointer hover:bg-orange-100 transition delay-75 p-0 border-none" 
    >
     
      <img
        src={image}
        alt={title}
        className="w-full h-[200px] object-cover m-0 rounded-[10px] transition-transform duration-300 ease-in-out transform hover:scale-105" 
      />
      <div className="p-4"> 
        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white line-clamp-3">
          {title}
        </h5>
        <p className="font-normal text-gray-700 dark:text-gray-400 line-clamp-3">
          {content}
        </p>
      </div>
    </Card>
  );
}
