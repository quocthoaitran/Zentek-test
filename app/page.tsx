import HotNFT from "@/components/collections/HotNFT";
import NewNFTCollections from "@/components/collections/NewNFTCollections";
import NFTDropCalendar from "@/components/collections/NFTDropCalendar";
import Promotion from "@/components/collections/Promotion";
import HeroSection from "@/components/hero/HeroSection";
import QuickAction from "@/components/quick-action/QuickAction";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <QuickAction />
      <section className="bg-background">
        <div className="container mx-auto px-5">
          <NewNFTCollections />
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6">
              <NFTDropCalendar />
            </div>

            <div className="col-span-12 md:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <HotNFT />
                </div>
                <div>
                  <Promotion />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
