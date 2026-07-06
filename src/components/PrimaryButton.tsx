type PrimaryButtonProps = {
    children: React.ReactNode;
  };
  
  export default function PrimaryButton({
    children,
  }: PrimaryButtonProps) {
    return (
      <button className="mt-10 rounded-2xl bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-emerald-700">
        {children}
      </button>
    );
  }