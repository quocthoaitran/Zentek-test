import React from "react";
import NFTLibrary from "./NFTLibrary";
import { newNFTCollections } from "@/lib/dummyData";

const NewNFTCollections = () => {
  return (
    <NFTLibrary
      title="New NFT Collections"
      collections={newNFTCollections}
      multipleItems={true}
    />
  );
};

export default NewNFTCollections;
