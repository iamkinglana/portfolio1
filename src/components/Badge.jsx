export default function Badge({ children }) {
  return (
    <span className="px-2 py-0.5 bg-teal-500/20 text-teal-400 rounded-full text-xs">
      {children}
    </span>
  );
}
