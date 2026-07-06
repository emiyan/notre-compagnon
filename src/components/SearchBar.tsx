export default function SearchBar() {
  return (
    <input
      type="text"
      placeholder="🔍 Où souhaitez-vous aller ?"
      className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-4 text-lg shadow-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
    />
  );
}