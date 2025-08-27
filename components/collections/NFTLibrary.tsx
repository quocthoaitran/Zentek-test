"use client";

import Image from "next/image";
import { CollectionInterface } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Card } from "../ui/card";

const NFTLibrary = ({
  title,
  collections,
  multipleItems = false,
  hasArrow = true,
}: {
  title: string;
  collections: CollectionInterface[];
  multipleItems?: boolean;
  hasArrow?: boolean;
}) => {
  return (
    <section className="py-2 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-[900] text-2xl md:text-[1.5rem] text-yellow-400 italic">
            {title}
          </h2>
        </div>
        <>
          <Carousel className="w-full">
            <CarouselContent className="-ml-1">
              {collections.map((collection, index) => (
                <CarouselItem
                  key={index}
                  className={`pl-1 ${
                    multipleItems ? "basis-1/3 md:basis-1/6" : ""
                  }`}
                >
                  <div className="p-1">
                    <Card
                      key={collection.id}
                      className={`flex-shrink-0 overflow-hidden hover:scale-105 transition-transform cursor-pointer border-0 rounded-xl p-0`}
                    >
                      <div className="relative w-full h-auto overflow-hidden">
                        <Image
                          src={collection.image || "/placeholder.svg"}
                          alt={collection.id.toString()}
                          width={140}
                          height={140}
                          layout="responsive"
                          className="object-cover"
                        />
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {hasArrow && (
              <>
                <CarouselPrevious className="absolute -top-12 left-auto right-10 z-10 rounded-lg bg-neutral-700 text-white" />
                <CarouselNext className="absolute -top-12 right-0 z-10 rounded-lg bg-neutral-700 text-white" />
              </>
            )}
          </Carousel>
        </>
      </div>
    </section>
  );
};

export default NFTLibrary;
