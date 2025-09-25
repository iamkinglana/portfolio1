export default function Detail({ title, value }) {
  return (
    <div className="flex justify-between py-2 border-b border-white/10">
      <span className="text-slate-400">{title}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
