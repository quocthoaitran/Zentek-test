"use client";

import React from "react";
import { Button } from "../ui/button";
import { NavMenuItems } from "@/shared/const";
import { usePathname, useRouter } from "next/navigation";

const NavMenu = ({ className }: { className?: string }) => {
  const pathName = usePathname();
  const router = useRouter();

  return (
    <>
      {NavMenuItems.map((item) => (
        <Button
          key={item.label}
          className={
            `${
              item.path === pathName
                ? "bg-gray-800 hover:bg-gray-700 text-yellow-500 font-medium px-6 py-2 rounded-full"
                : "text-gray-400 hover:text-gray-600 font-medium px-4"
            }` + (className ? ` ${className}` : "")
          }
          onClick={() => router.push(item.path)}
        >
          {item.label}
        </Button>
      ))}
    </>
  );
};

export default NavMenu;
