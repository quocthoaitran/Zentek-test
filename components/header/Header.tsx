"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

import NavMenu from "./NavMenu";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Drawer open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
      <header className="relative bg-[#131415] top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="md:hidden p-2 text-white hover:bg-gray-100 transition-transform duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div
                className={`transition-transform duration-300 w-8 h-8 ${
                  isMobileMenuOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                {isMobileMenuOpen ? (
                  <X style={{ width: "100%", height: "100%" }} />
                ) : (
                  <Menu style={{ width: "100%", height: "100%" }} />
                )}
              </div>
            </Button>

            <Image
              src="/images/logo.svg"
              alt="logo company"
              width={72}
              height={39}
              className="cursor-pointer"
            />
            <nav className="hidden md:flex items-center gap-1">
              <NavMenu />
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-full">
                SIGN UP
              </Button>
              <Button
                variant="outline"
                className="border-yellow-500 hover:border-yellow-400 text-white  bg-black font-medium px-6 py-2 rounded-full"
              >
                LOG IN
              </Button>
            </div>
          </div>
        </div>
      </header>
      <DrawerContent className="h-screen bg-gray-900 rounded-none border-none">
        <DrawerHeader className="sr-only h-0">
          <DrawerTitle>Navigation Menu</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col items-center justify-start pt-8 px-6 mt-[72px]">
          <div className="w-full max-w-sm space-y-6">
            <NavMenu className="w-full" />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default Header;
