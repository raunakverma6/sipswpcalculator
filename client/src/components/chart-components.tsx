import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { SipResult, SwpResult } from '@shared/schema';
import { formatCurrency } from '@/lib/calculations';

interface SIPGrowthChartProps {
  data: SipResult['yearlyBreakdown'];
}

export function SIPGrowthChart({ data }: SIPGrowthChartProps) {
  const chartData = data.map(item => ({
    year: item.year,
    invested: item.invested,
    returns: item.returns,
    balance: item.balance,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
        <XAxis 
          dataKey="year" 
          className="text-gray-600 dark:text-gray-400"
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          className="text-gray-600 dark:text-gray-400"
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
        />
        <Tooltip 
          formatter={(value: number, name: string) => [formatCurrency(value), name]}
          labelFormatter={(label) => `Year ${label}`}
          contentStyle={{
            backgroundColor: 'var(--background)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="invested" 
          stroke="hsl(220, 38%, 38%)" 
          strokeWidth={2}
          name="Total Invested"
          dot={{ fill: 'hsl(220, 38%, 38%)', strokeWidth: 2 }}
        />
        <Line 
          type="monotone" 
          dataKey="returns" 
          stroke="hsl(159, 69%, 38%)" 
          strokeWidth={2}
          name="Returns Earned"
          dot={{ fill: 'hsl(159, 69%, 38%)', strokeWidth: 2 }}
        />
        <Line 
          type="monotone" 
          dataKey="balance" 
          stroke="hsl(207, 90%, 54%)" 
          strokeWidth={3}
          name="Total Balance"
          dot={{ fill: 'hsl(207, 90%, 54%)', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface SIPBreakdownPieChartProps {
  totalInvested: number;
  totalReturns: number;
}

export function SIPBreakdownPieChart({ totalInvested, totalReturns }: SIPBreakdownPieChartProps) {
  const data = [
    { name: 'Total Invested', value: totalInvested, color: 'hsl(220, 38%, 38%)' },
    { name: 'Returns Earned', value: totalReturns, color: 'hsl(159, 69%, 38%)' },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => formatCurrency(value)} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface SWPDepletionChartProps {
  data: SwpResult['yearlyBreakdown'];
}

export function SWPDepletionChart({ data }: SWPDepletionChartProps) {
  const chartData = data.map(item => ({
    year: item.year,
    balance: item.balance,
    withdrawn: item.withdrawn,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
        <XAxis 
          dataKey="year" 
          className="text-gray-600 dark:text-gray-400"
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          className="text-gray-600 dark:text-gray-400"
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
        />
        <Tooltip 
          formatter={(value: number, name: string) => [formatCurrency(value), name]}
          labelFormatter={(label) => `Year ${label}`}
          contentStyle={{
            backgroundColor: 'var(--background)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="balance"
          stroke="hsl(220, 38%, 38%)"
          fill="hsl(220, 38%, 38%)"
          fillOpacity={0.6}
          name="Remaining Balance"
        />

      </AreaChart>
    </ResponsiveContainer>
  );
}
