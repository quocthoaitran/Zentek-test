export interface footerCategoriesInterface {
  title: string;
  links: {
    href: string;
    label: string;
    type?: "button";
  }[];
}[]

export interface CollectionInterface {
  id: number;
  image: string;
}
