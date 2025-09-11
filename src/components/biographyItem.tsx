import React from "react";
import AnimatedIcon from "@/components/animated/animated-icon";

type BiographyItemProps = {
  icon: React.ReactNode;
  delay: number;
  text: string;
  reverse?: boolean;
};

const BiographyItem: React.FC<BiographyItemProps> = ({
  icon,
  delay,
  text,
  reverse,
}) => {
  return (
    <div
      className={`flex items-center ${reverse ? "flex-row" : "flex-row-reverse"}`}
    >
      <div className="flex-shrink-0 rounded-full bg-muted p-2">
        <AnimatedIcon icon={icon} delay={delay} />
      </div>
      <div className="ml-2 max-w-[calc(100%-2rem)] rounded-lg p-2 text-sm sm:text-base lg:text-lg xl:text-xl">
        {text}
      </div>
    </div>
  );
};

export default BiographyItem;
