export default function DiscoverCard() {
    return (
      <button className="w-full rounded-3xl bg-emerald-600 p-6 text-left text-white shadow-xl transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-700">
        <div className="text-4xl">
          📍
        </div>
  
        <h2 className="mt-3 text-2xl font-bold">
          Découvrir autour de moi
        </h2>
  
        <p className="mt-2 text-emerald-100">
          Restaurants • Nature • Patrimoine • Insolite
        </p>
      </button>
    );
  }