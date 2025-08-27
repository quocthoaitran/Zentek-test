import React from "react";
import NFTLibrary from "./NFTLibrary";
import { nftDropCalendarCollections } from "@/lib/dummyData";

const NFTDropCalendar = () => {
  return (
    <NFTLibrary
      title="NFT DROP CALENDAR"
      collections={nftDropCalendarCollections}
    />
  );
};

export default NFTDropCalendar;
