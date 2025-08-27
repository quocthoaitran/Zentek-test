import { footerCategoriesInterface } from "./types";

export const slides = [
  "/images/hero-section.svg",
  "/images/hero-section.svg",
  "/images/hero-section.svg",
  "/images/hero-section.svg",
  "/images/hero-section.svg",
];

export const quickActions = [
  {
    icon: "/icons/free-to-earn.svg",
    title: "FREE TO EARN",
  },
  {
    icon: "/icons/ranking.svg",
    title: "RANKING",
  },
  {
    icon: "/icons/video-nft.svg",
    title: "VIDEO-NFT",
  },
  {
    icon: "/icons/how-to-buy.svg",
    title: "HOW TO BUY",
  },
  {
    icon: "/icons/new-nfts.svg",
    title: "NEW NFTS",
    isNew: true
  },
  {
    icon: "/icons/roadmaps.svg",
    title: "ROADMAPS",
  },
]

export const footerLinks = {
  aboutUs: [
    {
      href: "#",
      label: "Careers",
    },
    {
      href: "#",
      label: "Company Details",
    },
    {
      href: "#",
      label: "Terms & Conditions",
    },
    {
      href: "#",
      label: "Help center",
    },
    {
      href: "#",
      label: "Privacy Policy",
    },
    {
      href: "#",
      label: "Affiliate",
    },
  ],
  products: [
    {
      href: "#",
      label: "NFT Marketplace",
    },
    {
      href: "#",
      label: "Slingshot",
    },
    {
      href: "#",
      label: "Swaps",
    },
    {
      href: "#",
      label: "NFT Launchpad",
    },
    {
      href: "#",
      label: "Runes Platform",
    },
    {
      href: "#",
      label: "Creator Dashboard",
    },
  ],
  resources: [
    {
      href: "#",
      label: "Support",
    },
    {
      href: "#",
      label: "API",
    },
    {
      href: "#",
      label: "Feature Requests",
    },
    {
      href: "#",
      label: "Trust & Safety",
    },
    {
      href: "#",
      label: "Sitemap",
    },
  ],
  contactUs: [
    {
      href: "#",
      label: "support@tech.email",
    },
    {
      href: "#",
      label: "affiliate@tech.com",
    },
    {
      href: "#",
      label: "📱 Install App",
      type: "button",
    }
  ],
};

export const footerCategories: footerCategoriesInterface[] = [
  {
    title: "About Us",
    links: footerLinks.aboutUs,
  },
  {
    title: "Products",
    links: footerLinks.products,
  },
  {
    title: "Resources",
    links: footerLinks.resources,
  },
  {
    title: "Contact Us",
    links: footerLinks.contactUs,
  },
];

export const newNFTCollections = [
  {
    id: 1,
    image: "/images/collection-1.svg",
  },
  {
    id: 2,
    image: "/images/collection-2.svg",
  },
  {
    id: 3,
    image: "/images/collection-3.svg",
  },
  {
    id: 4,
    image: "/images/collection-4.svg",
  },
  {
    id: 5,
    image: "/images/collection-5.svg",
  },
  {
    id: 6,
    image: "/images/collection-1.svg",
  },
  {
    id: 7,
    image: "/images/collection-2.svg",
  },
];

export const nftDropCalendarCollections = [
  {
    id: 1,
    image: "/images/nft-drop-calendar-1.svg",
  },
];

export const hotNFTCollections = [
  {
    id: 1,
    image: "/images/hot-nft.svg",
  },
];

export const promotionCollections = [
  {
    id: 1,
    image: "/images/promotion.svg",
  },
];
