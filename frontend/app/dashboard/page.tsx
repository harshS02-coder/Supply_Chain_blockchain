// "use client";

// import { useAccount } from 'wagmi';
// import { Package, Truck, CheckCircle, XCircle } from 'lucide-react';
// import { useEffect, useState } from 'react';
// import { useRole } from '@/hooks/useRole';

// export default function DashboardPage() {
//   const { address } = useAccount();
//   const { isManufacturer } = useRole();
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;

//   const stats = [
//     { label: "Total Products", value: "142", icon: Package, color: "text-primary" },
//     { label: "In Transit", value: "24", icon: Truck, color: "text-warning" },
//     { label: "Delivered", value: "112", icon: CheckCircle, color: "text-success" },
//     { label: "Rejected", value: "6", icon: XCircle, color: "text-error" }
//   ];

//   return (
//     <div className="animate-page space-y-8">
//       <div>
//         <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
//         <p className="text-text-muted">
//           Welcome back {address ? `${address.slice(0,6)}...` : ""}. 
//           {isManufacturer && " You have Manufacturer privileges."}
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat, i) => (
//           <div key={i} className="glass-panel p-6 rounded-xl flex items-center justify-between">
//             <div>
//               <p className="text-sm text-text-muted mb-1">{stat.label}</p>
//               <h3 className="text-3xl font-bold font-display">{stat.value}</h3>
//             </div>
//             <div className={`p-3 rounded-lg bg-surface-2 ${stat.color}`}>
//               <stat.icon className="w-6 h-6" />
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 glass-panel p-6 rounded-xl min-h-[400px]">
//           <h3 className="text-xl font-semibold mb-6">Recent Shipments</h3>
//           <div className="flex flex-col items-center justify-center h-64 text-text-muted">
//             <Truck className="w-12 h-12 mb-4 opacity-20" />
//             <p>Connect your wallet to view real-time shipments</p>
//           </div>
//         </div>
//         <div className="glass-panel p-6 rounded-xl min-h-[400px]">
//           <h3 className="text-xl font-semibold mb-6">Activity Feed</h3>
//           <div className="space-y-4">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="flex gap-4 border-b border-border pb-4 last:border-0">
//                 <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0" />
//                 <div>
//                   <p className="text-sm font-medium">Product #10{i} status updated</p>
//                   <p className="text-xs text-text-muted">2 mins ago</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



//update 

"use client";

import { useAccount } from 'wagmi';
import { Package, Truck, CheckCircle, XCircle, Loader2, ExternalLink } from 'lucide-react';
import { useEffect, useState, useMemo } from 'react';
import { useRole } from '@/hooks/useRole';
import { useSupplyChain } from '@/hooks/useSupplyChain';
import Link from 'next/link';

export default function DashboardPage() {
  const { address } = useAccount();
  const { isManufacturer } = useRole();
  const { products, isLoading } = useSupplyChain();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // --- Live Data Calculation ---
  const statsData = useMemo(() => {
    if (!products || products.length === 0) {
      return { total: 0, inTransit: 0, delivered: 0, rejected: 0 };
    }

    return {
      total: products.length,
      inTransit: products.filter((p: any) => Number(p.status) === 1 || Number(p.status) === 2).length,
      delivered: products.filter((p: any) => Number(p.status) === 3).length,
      rejected: products.filter((p: any) => Number(p.status) === 4).length,
    };
  }, [products]);

  const recentProducts = useMemo(() => {
    return [...(products || [])].reverse().slice(0, 5);
  }, [products]);

  if (!mounted) return null;

  const stats = [
    { label: "Total Products", value: statsData.total.toString(), icon: Package, color: "text-cyan-500", bgColor: "bg-cyan-500/10" },
    { label: "In Transit", value: statsData.inTransit.toString(), icon: Truck, color: "text-amber-500", bgColor: "bg-amber-500/10" },
    { label: "Delivered", value: statsData.delivered.toString(), icon: CheckCircle, color: "text-green-500", bgColor: "bg-green-500/10" },
    { label: "Rejected", value: statsData.rejected.toString(), icon: XCircle, color: "text-red-500", bgColor: "bg-red-500/10" }
  ];

  return (
    <div className="animate-page space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-white font-display">System Overview</h1>
          <p className="text-slate-400">
            Welcome, <span className="text-slate-200 font-mono">{address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Guest"}</span>. 
            {isManufacturer && <span className="ml-2 text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded text-xs">Manufacturer Mode</span>}
          </p>
        </div>
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            Syncing with Blockchain...
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl flex items-center justify-between hover:border-slate-700 transition-colors">
            <div>
              <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-lg ${stat.bgColor} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Shipments Table */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 p-6 rounded-xl min-h-[400px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Recent Inventory</h3>
            <Link href="/products" className="text-xs text-cyan-500 hover:underline">View All</Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {recentProducts.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-20 text-center text-slate-500">No products found.</td>
                  </tr>
                ) : (
                  recentProducts.map((p: any) => (
                    <tr key={p.id.toString()} className="group">
                      <td className="py-4">
                        <p className="font-medium text-slate-200">{p.name}</p>
                        <p className="text-xs text-slate-500">ID: #{p.id.toString()}</p>
                      </td>
                      <td className="py-4 text-slate-400">${p.price.toString()}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          Number(p.status) === 3 ? 'bg-green-500/10 text-green-500' : 
                          Number(p.status) === 4 ? 'bg-red-500/10 text-red-500' : 
                          'bg-cyan-500/10 text-cyan-500'
                        }`}>
                          {['Created', 'In Transit', 'In Warehouse', 'Delivered', 'Rejected'][Number(p.status)]}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <Link href={`/products/${p.id.toString()}`} className="inline-block p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Simplified Activity Feed */}
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl min-h-[400px]">
          <h3 className="text-xl font-semibold mb-6 text-white">Live Feed</h3>
          <div className="space-y-6">
            {recentProducts.length === 0 ? (
              <p className="text-center text-slate-500 py-10">Waiting for events...</p>
            ) : (
              recentProducts.slice(0, 5).map((p: any, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== 4 && <div className="absolute left-[7px] top-6 bottom-[-24px] w-[2px] bg-slate-800" />}
                  <div className="w-4 h-4 mt-1 rounded-full bg-cyan-500/20 border-2 border-cyan-500 flex-shrink-0 z-10" />
                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      Product <span className="text-cyan-500">#{p.id.toString()}</span> was {['Created', 'moved to Transit', 'stored in Warehouse', 'Delivered', 'Rejected'][Number(p.status)]}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Confirmed on Localhost</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}