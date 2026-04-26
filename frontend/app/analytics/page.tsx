// "use client";

// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// export default function AnalyticsPage() {
//   const barData = [
//     { name: 'Jan', created: 40, delivered: 24 },
//     { name: 'Feb', created: 30, delivered: 13 },
//     { name: 'Mar', created: 20, delivered: 98 },
//     { name: 'Apr', created: 27, delivered: 39 },
//     { name: 'May', created: 18, delivered: 48 },
//   ];

//   const pieData = [
//     { name: 'Delivered', value: 400 },
//     { name: 'In Transit', value: 300 },
//     { name: 'Rejected', value: 50 },
//   ];

//   const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

//   return (
//     <div className="animate-page space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold mb-2">Analytics</h1>
//         <p className="text-text-muted">Data insights and performance metrics.</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="glass-panel p-6 rounded-xl">
//           <h3 className="text-xl font-semibold mb-6">Products Volume</h3>
//           <div className="h-80 w-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={barData}>
//                 <XAxis dataKey="name" stroke="#8a95a8" />
//                 <YAxis stroke="#8a95a8" />
//                 <Tooltip 
//                   contentStyle={{ backgroundColor: '#1a1e29', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
//                   itemStyle={{ color: '#e2e8f0' }}
//                 />
//                 <Bar dataKey="created" fill="#00c4cc" radius={[4, 4, 0, 0]} />
//                 <Bar dataKey="delivered" fill="#22c55e" radius={[4, 4, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="glass-panel p-6 rounded-xl">
//           <h3 className="text-xl font-semibold mb-6">Status Distribution</h3>
//           <div className="h-80 w-full flex items-center justify-center">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={pieData}
//                   innerRadius={80}
//                   outerRadius={120}
//                   paddingAngle={5}
//                   dataKey="value"
//                 >
//                   {pieData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip 
//                   contentStyle={{ backgroundColor: '#1a1e29', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
//                 />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//           <div className="flex justify-center gap-6 mt-4">
//             {pieData.map((entry, index) => (
//               <div key={index} className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
//                 <span className="text-sm text-text-muted">{entry.name}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// updated by gemini

"use client";

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useSupplyChain } from '@/hooks/useSupplyChain';
import { Loader2 } from 'lucide-react';

export default function AnalyticsPage() {
  const { products, isLoading } = useSupplyChain();

  // --- Data Processing Logic ---

  const { barData, pieData } = useMemo(() => {
    if (!products || products.length === 0) {
      return { barData: [], pieData: [] };
    }

    // 1. Process Pie Chart Data (Status Distribution)
    const statusCounts = {
      Delivered: 0,
      "In Transit": 0,
      Rejected: 0,
    };

    products.forEach((p: any) => {
      const status = Number(p.status);
      if (status === 3) statusCounts.Delivered++;
      else if (status === 1 || status === 2) statusCounts["In Transit"]++;
      else if (status === 4) statusCounts.Rejected++;
    });

    const processedPieData = [
      { name: 'Delivered', value: statusCounts.Delivered },
      { name: 'In Transit', value: statusCounts["In Transit"] },
      { name: 'Rejected', value: statusCounts.Rejected },
    ].filter(data => data.value > 0); // Only show statuses that have items

    // 2. Process Bar Chart Data (Monthly Volume)
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyStats: Record<string, { name: string, created: number, delivered: number }> = {};

    // Get current month and the last 5 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const mName = monthNames[d.getMonth()];
      monthlyStats[mName] = { name: mName, created: 0, delivered: 0 };
    }

    products.forEach((p: any) => {
      const date = new Date(Number(p.timestamp) * 1000); // Solidity timestamp is in seconds
      const mName = monthNames[date.getMonth()];
      
      if (monthlyStats[mName]) {
        monthlyStats[mName].created += 1;
        if (Number(p.status) === 3) {
          monthlyStats[mName].delivered += 1;
        }
      }
    });

    return {
      pieData: processedPieData,
      barData: Object.values(monthlyStats),
    };
  }, [products]);

  const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

  if (isLoading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center text-gray-500">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-cyan-500" />
        <p>Analyzing blockchain data...</p>
      </div>
    );
  }

  return (
    <div className="animate-page space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-gray-400">Real-time insights from your smart contract.</p>
      </div>

      {products.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-xl border border-dashed border-slate-800">
          <p className="text-gray-500">No data available. Create some products to see analytics!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Volume Bar Chart */}
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-6">Monthly Volume</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <Bar dataKey="created" fill="#00c4cc" radius={[4, 4, 0, 0]} name="Products Created" />
                  <Bar dataKey="delivered" fill="#22c55e" radius={[4, 4, 0, 0]} name="Successfully Delivered" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Distribution Pie Chart */}
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-6">Current Status Distribution</h3>
            <div className="h-80 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {pieData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-xs text-gray-400">{entry.name} ({entry.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}