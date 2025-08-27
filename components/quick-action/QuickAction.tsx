import { quickActions } from "@/lib/dummyData";
import Image from "next/image";
import React from "react";

const QuickAction = () => {
  return (
    <section className="py-6 bg-neutral-800">
      <div className="container mx-auto px-6">
        <div className="flex justify-center">
          <div className="grid grid-cols-6 gap-1 md:gap-16 max-w-6xl">
            {quickActions.map((action, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center cursor-pointer w-full h-full hover:opacity-80 transition-opacity"
              >
                <div className="relative w-[28px] h-[28px] md:w-[42px] md:h-[42px] mb-2">
                  <Image
                    src={action.icon}
                    alt={action.title}
                    fill
                    className="object-contain"
                  />
                  {action.isNew && (
                    <div className="absolute -top-1 -right-5 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded font-bold">
                      NEW
                    </div>
                  )}
                </div>
                <h3 className="font-space-grotesk font-medium text-[10px] md:text-sm text-white">
                  {action.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickAction;
