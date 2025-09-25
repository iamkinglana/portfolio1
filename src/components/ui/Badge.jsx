export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/8 backdrop-blur-sm border border-white/6">
      {children}
    </span>
  );
}
