import { Button } from "flowbite-react";

function DepartementItem({
  isSelected,
  name,
  onSelected: onTap,
  onDelete,
}: {
  name: string;
  isSelected: boolean;
  onDelete: VoidFunction;
  onSelected: VoidFunction;
}) {
  return (
    <div
      className={`
       ${
         isSelected && "bg-blue-200"
       } transition duration-150  cursor-pointer shadow-[_1px_1px_4px_1px_rgba(0,0,0,0.3)] rounded-[.5rem]  flex justify-between items-center`}
    >
      <p
        onClick={onTap}
        className="w-[100%] h-[100%] p-[.5rem] text-[1rem] font-medium text-gray-900 dark:text-white"
      >
        {name}
      </p>
      <Button className="m-[.5rem]" onClick={onDelete} color="failure" pill>
        delete
      </Button>
    </div>
  );
}

export default DepartementItem;
