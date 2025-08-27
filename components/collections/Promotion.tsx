import React from "react";
import NFTLibrary from "./NFTLibrary";
import { promotionCollections } from "@/lib/dummyData";

const Promotion = () => {
  return (
    <NFTLibrary
      title="PROMOTION"
      collections={promotionCollections}
      hasArrow={false}
    />
  );
};

export default Promotion;
