import YutoriSvg from "../assets/yutori_logo.svg?react";

type Props = {
  className?: string;
};

function YutoriLogo({ className = "" }: Props) {
  return (
    <YutoriSvg
      className={`transition-colors duration-200 hover:scale-105 ${className}`}
      style={{
        fill: "currentColor",
      }}
      data-cy="yutori-logo"
    />
  );
}

export default YutoriLogo;
