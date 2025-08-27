import React from "react";
import NFTLibrary from "./NFTLibrary";
import { hotNFTCollections } from "@/lib/dummyData";

const HotNFT = () => {
  return (
    <NFTLibrary
      title="HOT NFT"
      collections={hotNFTCollections}
      hasArrow={false}
    />
  );
};

export default HotNFT;
