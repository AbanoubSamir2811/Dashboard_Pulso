import { useRef } from "react";

export default function SelectImg({ selectedImage, handleFileChange, errors }) {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div
      className="bg-slate-100 mb-[1rem] w-full h-[12rem] rounded-[1rem]  border-[.2rem] border-gray-200  flex text-center justify-center items-center cursor-pointer"
      onClick={handleClick}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {selectedImage ? (
        <img
          src={selectedImage}
          alt="Selected"
          className="w-full h-full object-cover"
        />
      ) : errors.imageUrl ? (
        <div className="w-fit h-fit text-red-600">{errors.image.message}</div>
      ) : (
        <span className="text-blue-400 underline text-[.8rem]">
          Selecte Image
        </span>
      )}
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
}
