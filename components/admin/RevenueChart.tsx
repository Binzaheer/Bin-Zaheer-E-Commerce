"use client";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", income: 30 },
  { name: "Feb", income: 50 },
  { name: "Mar", income: 40 },
  { name: "Apr", income: 60 },
  { name: "May", income: 45 },
];

export default function RevenueChart() {
  return (
    <div className="rounded-xl bg-white dark:bg-[#020617] p-6 shadow h-72">
      <h3 className="mb-4 font-semibold text-gray-700 dark:text-white">
        Total Revenue
      </h3>
      <ResponsiveContainer width="100%" height="95%">
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#888" />
          <Tooltip />
          <Line type="monotone" dataKey="income" stroke="#22c55e" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
