import React from "react";
import { Button } from "../ui/button";
import { footerCategories } from "@/lib/dummyData";
import FooterLinkItem from "./FooterLinkItem";

const Footer = () => {
  return (
    <footer className="bg-card py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {footerCategories.map((category, index) => (
            <div key={index}>
              <h4 className="font-space-grotesk font-bold text-white mb-4">
                {category.title}
              </h4>
              <ul className="space-y-2 text-[#D2D2D2] font-dm-sans">
                {category.links.map((link, linkIndex) =>
                  link.type !== "button" ? (
                    <FooterLinkItem key={linkIndex} href={link.href}>
                      {link.label}
                    </FooterLinkItem>
                  ) : (
                    <div key={linkIndex} className="bg-red rounded ">
                      <Button className="mt-4 rounded bg-neutral-800 cursor-pointer text-white text-xl font-bold">
                        📱 Install App
                      </Button>
                    </div>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
