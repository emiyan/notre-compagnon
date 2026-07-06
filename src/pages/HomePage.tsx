import HomeHeader from "../components/HomeHeader";
import SearchBar from "../components/SearchBar";
import DiscoverCard from "../components/DiscoverCard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-6 pt-12 pb-8">
        <HomeHeader />

        <SearchBar />

        <DiscoverCard />
      </div>
    </main>
  );
}