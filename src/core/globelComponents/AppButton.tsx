export default function AppButton({
  text,
  textSize = "",
  PXSize = "",
  PYSize = "",
  roundedSize = "",
  isReversColor = false,
  bgColor,
  hoverBgColor,
  hoverTxtColor,
  width,
  onClick,
}: {
  onClick: VoidFunction | undefined;
  text: string;
  bgColor?: string;
  hoverTxtColor?: string;
  hoverBgColor?: string;
  roundedSize?: string;
  textSize?: string;
  PXSize?: string;
  PYSize?: string;
  isReversColor?: boolean;
  width?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${isReversColor ? "bg-[#CBF2FE]" : bgColor ?? "bg-[#004A5E]"}
        ${isReversColor ? "text-black" : "text-white"}
        ${textSize != "" ? `text-${textSize}` : `text-[.9rem]`}
        ${PXSize != "" ? `px-${PXSize}` : "px-[2rem]"}
        ${PYSize != "" ? `py-${PYSize}` : "py-[1rem]"}
        ${width != "" ? `w-${width}` : "w-fit"}
        hover:${isReversColor ? "bg-[#004A5E]" : hoverBgColor ?? "bg-[#CBF2FE]"}
        hover:${isReversColor ? "text-white" : hoverTxtColor ?? "text-black"}
       ${roundedSize != "" ? `rounded-${roundedSize}` : "rounded-[1rem]"}
        font-bold
        transition duration-300 ease-in-out
        h-fit
      `}
    >
      {text}
    </button>
  );
}
