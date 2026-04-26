// "use client";

// import { CheckCircle2, Clock, XCircle, ArrowRight } from 'lucide-react';

// export default function ActivityPage() {
//   const transactions = [
//     { id: "0x12...34", type: "Create Product", status: "Confirmed", time: "10 mins ago", hash: "0xabcdef1234567890" },
//     { id: "0x56...78", type: "Transfer Ownership", status: "Pending", time: "2 mins ago", hash: "0x1234567890abcdef" },
//     { id: "0x90...12", type: "Update Status", status: "Failed", time: "1 hour ago", hash: "0x9876543210fedcba" },
//   ];

//   return (
//     <div className="animate-page space-y-6 max-w-4xl mx-auto">
//       <div>
//         <h1 className="text-3xl font-bold mb-2">Activity History</h1>
//         <p className="text-text-muted">Your recent on-chain transactions and notifications.</p>
//       </div>

//       <div className="glass-panel rounded-xl overflow-hidden">
//         <div className="p-4 border-b border-border flex gap-2">
//           <button className="px-4 py-1.5 bg-surface-2 rounded-full text-sm font-medium border border-border">All</button>
//           <button className="px-4 py-1.5 hover:bg-surface-2 rounded-full text-sm font-medium border border-transparent transition-colors">Pending</button>
//           <button className="px-4 py-1.5 hover:bg-surface-2 rounded-full text-sm font-medium border border-transparent transition-colors">Confirmed</button>
//           <button className="px-4 py-1.5 hover:bg-surface-2 rounded-full text-sm font-medium border border-transparent transition-colors">Failed</button>
//         </div>

//         <div className="divide-y divide-border">
//           {transactions.map((tx, i) => (
//             <div key={i} className="p-4 hover:bg-surface-2/30 transition-colors flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 {tx.status === 'Confirmed' && <CheckCircle2 className="w-6 h-6 text-success" />}
//                 {tx.status === 'Pending' && <Clock className="w-6 h-6 text-warning animate-pulse" />}
//                 {tx.status === 'Failed' && <XCircle className="w-6 h-6 text-error" />}
                
//                 <div>
//                   <h4 className="font-medium">{tx.type}</h4>
//                   <div className="flex items-center gap-2 mt-1">
//                     <span className="text-sm text-text-muted">{tx.time}</span>
//                     <span className="text-text-muted/50">•</span>
//                     <span className="text-sm text-primary hover:underline cursor-pointer flex items-center gap-1">
//                       {tx.hash} <ArrowRight className="w-3 h-3" />
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               <div>
//                 {tx.status === 'Failed' && (
//                   <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-surface-2 transition-colors">
//                     Retry
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


//updated 


"use client";

import { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Clock, ArrowRight, Loader2 } from 'lucide-react';
import { usePublicClient } from 'wagmi';
import { SUPPLY_CHAIN_ABI, SUPPLY_CHAIN_ADDRESS } from '@/lib/contracts';

export default function ActivityPage() {
  // --- Hydration Fix ---
  const [mounted, setMounted] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const publicClient = usePublicClient();

  // Set mounted to true only after the first client-side render
  useEffect(() => {
    setMounted(true);
  }, []);

  // --- Data Fetching Logic ---
  const fetchHistory = async () => {
    if (!publicClient) return;
    
    try {
      setIsLoading(true);
      // Fetch all historical events from the smart contract
      const logs = await publicClient.getContractEvents({
        address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
        abi: SUPPLY_CHAIN_ABI,
        fromBlock: 0n, 
      });

      const formattedLogs = logs.map((log: any) => {
        const eventName = log.eventName || "Contract Interaction";
        // Convert camelCase (ProductCreated) to Spaced (Product Created)
        const typeLabel = eventName.replace(/([A-Z])/g, ' $1').trim();
        
        return {
          // Safe string slicing for the ID
          shortHash: log.transactionHash.substring(0, 6) + "..." + log.transactionHash.substring(log.transactionHash.length - 4),
          type: typeLabel,
          status: "Confirmed",
          blockInfo: "Block #" + log.blockNumber.toString(),
          fullHash: log.transactionHash,
        };
      }).reverse(); // Most recent first

      setActivities(formattedLogs);
    } catch (err) {
      console.error("Blockchain Fetch Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial Fetch
  useEffect(() => {
    if (mounted) {
      fetchHistory();
    }
  }, [mounted, publicClient]);

  // Real-time listener for new events
  useEffect(() => {
    if (!publicClient || !mounted) return;

    const unwatch = publicClient.watchContractEvent({
      address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
      abi: SUPPLY_CHAIN_ABI,
      onLogs: () => {
        fetchHistory(); // Refresh list when a new event is detected
      },
    });

    return () => unwatch();
  }, [publicClient, mounted]);

  const filteredActivities = useMemo(() => {
    return activities.filter(act => 
      filter === 'All' ? true : act.status === filter
    );
  }, [activities, filter]);

  // --- Hydration Safety Check ---
  // If we are server-side, we render a simple loader to match the initial client state
  if (!mounted) {
    return (
      <div className="flex h-96 w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
      </div>
    );
  }

  return (
    <div className="animate-page mx-auto max-w-4xl space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold text-white">Activity History</h1>
          <p className="text-sm text-slate-400">Real-time ledger of your smart contract events.</p>
        </div>
        <button 
          onClick={fetchHistory}
          className="mb-2 text-xs text-cyan-500 underline transition-colors hover:text-cyan-400"
        >
          Refresh Ledger
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 shadow-2xl">
        {/* Filter Bar */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-800 p-4">
          {['All', 'Confirmed', 'Pending'].map((f) => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                filter === f 
                ? 'border-cyan-500/50 bg-cyan-500/20 text-cyan-400' 
                : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Activity List */}
        <div className="divide-y divide-slate-800">
          {isLoading ? (
            <div className="p-12 text-center text-slate-500">
              <Loader2 className="mx-auto mb-2 h-6 w-6 animate-spin text-cyan-500" />
              <p className="text-sm">Querying Localhost:8545...</p>
            </div>
          ) : filteredActivities.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">
              No blockchain activity found.
            </div>
          ) : (
            filteredActivities.map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 transition-colors hover:bg-slate-800/30">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-green-500/10 p-1">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">{tx.type}</h4>
                    <div className="mt-0.5 flex items-center gap-2">
                      <span className="text-xs text-slate-500">{tx.blockInfo}</span>
                      <span className="text-slate-700">•</span>
                      <span className="font-mono text-xs text-cyan-600">{tx.shortHash}</span>
                    </div>
                  </div>
                </div>
                
                <a 
                  href={"https://etherscan.io/tx/" + tx.fullHash}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-slate-500 transition-all hover:bg-slate-800 hover:text-cyan-400"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}