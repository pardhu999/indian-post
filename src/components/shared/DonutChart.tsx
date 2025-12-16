import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  value: number;
  total: number;
  label: string;
  color: string;
}

export function DonutChart({ value, total, label, color }: DonutChartProps) {
  const data = [
    { name: 'value', value: value },
    { name: 'remaining', value: total - value }
  ];

  const COLORS = [color, '#f0f0f0'];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={60}
              startAngle={90}
              endAngle={-270}
              paddingAngle={0}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-semibold">{value}</span>
        </div>
      </div>
      <p className="mt-3 text-gray-600">{label}</p>
    </div>
  );
}
