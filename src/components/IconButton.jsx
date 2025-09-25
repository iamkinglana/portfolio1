export default function IconButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
    >
      {children}
    </button>
  );
}
