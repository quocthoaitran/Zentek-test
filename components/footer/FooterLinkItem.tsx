import Link from "next/link";
import React from "react";

const FooterLinkItem = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <li>
      <Link href={href} className="hover:text-foreground transition-colors">
        {children}
      </Link>
    </li>
  );
};

export default FooterLinkItem;
