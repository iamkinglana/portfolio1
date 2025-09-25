export default function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold text-teal-400">{value}</div>
      <div className="text-slate-400 text-sm">{label}</div>
    </div>
  );
}
