import { WorldMapInteractive } from "@/components/maps/world-map";
import { PageHeader } from "@/components/page-header";

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center">
      <PageHeader
        title="Welcome to Global Roam"
        subtitle="Your interactive guide to the world's wonders. Select a country on the map to begin your adventure."
      />
      <div className="w-full max-w-4xl mt-8">
        <WorldMapInteractive />
      </div>
    </div>
  );
}
