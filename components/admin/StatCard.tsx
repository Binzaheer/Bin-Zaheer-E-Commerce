export default function StatCard({ title, value, sub }: any) {
  return (
    <div className="rounded-xl bg-white dark:bg-[#020617] p-5 shadow">
      <p className="text-sm text-gray-400">{title}</p>
      <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
        {value}
      </h2>
      <p className="text-xs text-green-500 mt-1">{sub}</p>
    </div>
  );
}
