// "use client";

// import { useState } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { Plus, Search, Filter, X } from 'lucide-react';
// import { useSupplyChain } from '@/hooks/useSupplyChain';
// import { TxButton } from '@/components/web3/TxButton';
// import toast from 'react-hot-toast';

// export default function ProductsPage() {
//   const router = useRouter();
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
  
//   // Form State
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [imageHash, setImageHash] = useState("");

//   const { createProduct, isPending } = useSupplyChain();

//   const handleCreate = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await createProduct(name, description, Number(price), Number(quantity), imageHash);
//       toast.success("Transaction submitted!");
//       setShowForm(false);
//       // Reset form
//       setName(""); setDescription(""); setPrice(""); setQuantity(""); setImageHash("");
//     } catch (err: unknown) {
//       const message = err instanceof Error ? err.message : "Failed to create product";
//       toast.error(message);
//     }
//   };

//   const mockProducts = [
//     { id: 1, name: "Premium Laptop", status: "InTransit", price: "1200", date: "2024-03-10" },
//     { id: 2, name: "Wireless Earbuds", status: "Delivered", price: "150", date: "2024-03-08" },
//     { id: 3, name: "Smartwatch", status: "Created", price: "300", date: "2024-03-12" },
//   ];

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'Created': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
//       case 'InTransit': return 'bg-warning/20 text-warning border-warning/30 animate-pulse-ring';
//       case 'Delivered': return 'bg-success/20 text-success border-success/30';
//       case 'Rejected': return 'bg-error/20 text-error border-error/30';
//       default: return 'bg-surface-2 text-text-muted border-border';
//     }
//   };

//   return (
//     <div className="animate-page space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold mb-2">Products</h1>
//           <p className="text-text-muted">Manage and track your products.</p>
//         </div>
//         <button 
//           onClick={() => setShowForm(!showForm)}
//           className="bg-primary text-bg font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-hover transition-colors"
//         >
//           {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
//           {showForm ? "Cancel" : "Create Product"}
//         </button>
//       </div>

//       {showForm && (
//         <div className="glass-panel p-6 rounded-xl animate-page">
//           <h2 className="text-xl font-semibold mb-4">Create New Product</h2>
//           <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input type="text" placeholder="Product Name" required className="bg-surface-2 border border-border rounded-lg p-3" value={name} onChange={e => setName(e.target.value)} />
//             <input type="number" placeholder="Price (USD)" required className="bg-surface-2 border border-border rounded-lg p-3" value={price} onChange={e => setPrice(e.target.value)} />
//             <input type="number" placeholder="Quantity" required className="bg-surface-2 border border-border rounded-lg p-3" value={quantity} onChange={e => setQuantity(e.target.value)} />
//             <input type="text" placeholder="IPFS Image Hash (CID)" className="bg-surface-2 border border-border rounded-lg p-3" value={imageHash} onChange={e => setImageHash(e.target.value)} />
//             <textarea placeholder="Description" required className="bg-surface-2 border border-border rounded-lg p-3 md:col-span-2" value={description} onChange={e => setDescription(e.target.value)} />
//             <div className="md:col-span-2 flex justify-end mt-2">
//               <TxButton isPending={isPending} type="submit">Create on Blockchain</TxButton>
//             </div>
//           </form>
//         </div>
//       )}

//       <div className="glass-panel rounded-xl overflow-hidden">
//         <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
//             <input 
//               type="text" 
//               placeholder="Search products by ID or name..."
//               className="w-full bg-surface-2 border border-border rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-colors"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//           <button className="px-4 py-2 bg-surface-2 border border-border rounded-lg text-sm flex items-center gap-2 hover:bg-surface transition-colors">
//             <Filter className="w-4 h-4" />
//             Filter
//           </button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm whitespace-nowrap">
//             <thead className="bg-surface-2/50 text-text-muted">
//               <tr>
//                 <th className="px-6 py-4 font-medium">ID</th>
//                 <th className="px-6 py-4 font-medium">Name</th>
//                 <th className="px-6 py-4 font-medium">Price (USD)</th>
//                 <th className="px-6 py-4 font-medium">Status</th>
//                 <th className="px-6 py-4 font-medium">Date</th>
//                 <th className="px-6 py-4 font-medium text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-border">
//               {mockProducts.map((product) => (
//                 <tr 
//                   key={product.id} 
//                   className="hover:bg-surface-2/30 transition-colors cursor-pointer"
//                   onClick={() => router.push(`/products/${product.id}`)}
//                 >
//                   <td className="px-6 py-4 font-medium">#{product.id}</td>
//                   <td className="px-6 py-4">{product.name}</td>
//                   <td className="px-6 py-4">${product.price}</td>
//                   <td className="px-6 py-4">
//                     <span className={`px-2.5 py-1 rounded-full text-xs border ${getStatusColor(product.status)}`}>
//                       {product.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-text-muted">{product.date}</td>
//                   <td className="px-6 py-4 text-right">
//                     <Link href={`/products/${product.id}`} className="text-primary hover:underline" onClick={(e) => e.stopPropagation()}>
//                       View Details
//                     </Link>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }



//update by gemini
// "use client";

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { Plus, Search, Filter, X, Loader2 } from 'lucide-react';
// import { useSupplyChain } from '@/hooks/useSupplyChain';
// import { TxButton } from '@/components/web3/TxButton';
// import toast from 'react-hot-toast';
// import error from 'next/error';

// export default function ProductsPage() {
//   const router = useRouter();
//   const [search, setSearch] = useState("");
//   const [showForm, setShowForm] = useState(false);
  
//   // Form State
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [quantity, setQuantity] = useState("");
//   const [imageHash, setImageHash] = useState("");

//   // Get products and refresh function from your hook
//   const { createProduct, isPending, products, isLoading, fetchProducts } = useSupplyChain();

//   const handleCreate = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       // 1. Send transaction to blockchain
//       const tx = await createProduct(name, description, Number(price), Number(quantity), imageHash);
//       toast.success("Transaction submitted! Waiting for confirmation...");
      
//       // 2. Clear UI state
//       setShowForm(false);
//       setName(""); setDescription(""); setPrice(""); setQuantity(""); setImageHash("");
      
//       // 3. Refresh the list from the blockchain after transaction is mined
//       if (fetchProducts) await fetchProducts();
//       toast.success("Product created successfully!");
      
//     } catch (err: unknown) {
//       const message = err instanceof Error ? err.message : "Failed to create product";
//       toast.error(message);
//     }
//   };

//   const getStatusColor = (status: string | number) => {
//     // Map numerical status from Solidity to labels if necessary
//     const statusLabel = typeof status === 'number' ? ['Created', 'InTransit', 'Delivered', 'Rejected'][status] : status;
    
//     switch (statusLabel) {
//       case 'Created': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
//       case 'InTransit': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30 animate-pulse';
//       case 'Delivered': return 'bg-green-500/20 text-green-500 border-green-500/30';
//       case 'Rejected': return 'bg-red-500/20 text-red-500 border-red-500/30';
//       default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
//     }
//   };

//   // Filter products based on search bar
//   const filteredProducts = (products || []).filter(p => 
//     p.name.toLowerCase().includes(search.toLowerCase()) || 
//     p.id.toString().includes(search)
//   );

//   console.log("HOOK STATE:", { 
//   productsLength: products?.length, 
//   isLoading, 
//   // readError: readError?.message, 
//   writeError: error?.message 
// });

//   return (
//     <div className="animate-page space-y-6">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold mb-2">Products</h1>
//           <p className="text-gray-400">Manage and track your products on-chain.</p>
//         </div>
//         <button 
//           onClick={() => setShowForm(!showForm)}
//           className="bg-cyan-500 text-black font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-cyan-400 transition-colors"
//         >
//           {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
//           {showForm ? "Cancel" : "Create Product"}
//         </button>
//       </div>

//       {showForm && (
//         <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl animate-in fade-in zoom-in duration-200">
//           <h2 className="text-xl font-semibold mb-4">Create New Product</h2>
//           <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <input type="text" placeholder="Product Name" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={name} onChange={e => setName(e.target.value)} />
//             <input type="number" placeholder="Price (USD)" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={price} onChange={e => setPrice(e.target.value)} />
//             <input type="number" placeholder="Quantity" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={quantity} onChange={e => setQuantity(e.target.value)} />
//             <input type="text" placeholder="IPFS Image Hash (CID)" className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={imageHash} onChange={e => setImageHash(e.target.value)} />
//             <textarea placeholder="Description" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 md:col-span-2 outline-none focus:border-cyan-500" value={description} onChange={e => setDescription(e.target.value)} />
//             <div className="md:col-span-2 flex justify-end mt-2">
//               <TxButton isPending={isPending} type="submit">Create on Blockchain</TxButton>
//             </div>
//           </form>
//         </div>
//       )}

//       <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
//         <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row gap-4">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
//             <input 
//               type="text" 
//               placeholder="Search products by ID or name..."
//               className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left text-sm whitespace-nowrap">
//             <thead className="bg-slate-800/50 text-gray-400">
//               <tr>
//                 <th className="px-6 py-4 font-medium">ID</th>
//                 <th className="px-6 py-4 font-medium">Name</th>
//                 <th className="px-6 py-4 font-medium">Price (USD)</th>
//                 <th className="px-6 py-4 font-medium">Status</th>
//                 <th className="px-6 py-4 font-medium text-right">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-800">
//               {isLoading ? (
//                 <tr>
//                   <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
//                     <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
//                     Fetching from Blockchain...
//                   </td>
//                 </tr>
//               ) : filteredProducts.length === 0 ? (
//                 <tr>
//                   <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
//                     No products found on the blockchain.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredProducts.map((product) => (
//                   <tr 
//                     key={product.id.toString()} 
//                     className="hover:bg-slate-800/30 transition-colors cursor-pointer"
//                     onClick={() => router.push(`/products/${product.id}`)}
//                   >
//                     <td className="px-6 py-4 font-medium">#{product.id.toString()}</td>
//                     <td className="px-6 py-4">{product.name}</td>
//                     <td className="px-6 py-4">${product.price.toString()}</td>
//                     <td className="px-6 py-4">
//                       <span className={`px-2.5 py-1 rounded-full text-xs border ${getStatusColor(product.status)}`}>
//                         {/* If status is an enum index (0,1,2), you might need to map it */}
//                         {typeof product.status === 'number' ? ['Created', 'InTransit', 'Delivered'][product.status] : product.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <Link href={`/products/${product.id}`} className="text-cyan-500 hover:underline" onClick={(e) => e.stopPropagation()}>
//                         View Details
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Search, X, Loader2 } from 'lucide-react';
import { useSupplyChain } from '@/hooks/useSupplyChain';
import { TxButton } from '@/components/web3/TxButton';
import toast from 'react-hot-toast';

export default function ProductsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [imageHash, setImageHash] = useState("");

  const { createProduct, isPending, products, isLoading, fetchProducts } = useSupplyChain();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🚀 Initializing Creation for:", name);

    try {
      // 1. Call the async create function
      // We convert strings to Numbers here so BigInt() in the hook doesn't crash
      const hash = await createProduct(
        name, 
        description, 
        Number(price), 
        Number(quantity), 
        imageHash
      );
      
      console.log("✅ Transaction Hash Received:", hash);
      toast.success("Transaction submitted! Confirming on blockchain...");
      
      // 2. Clear UI state
      setShowForm(false);
      setName(""); setDescription(""); setPrice(""); setQuantity(""); setImageHash("");
      
      // 3. Small delay to allow block mining, then refresh
      setTimeout(async () => {
        await fetchProducts();
        toast.success("Table updated with new product!");
      }, 2000);
      
    } catch (err: any) {
      console.error("❌ Error in handleCreate:", err);
      // Extracts the short error message (e.g., "User rejected request")
      const message = err.shortMessage || err.message || "Failed to create product";
      toast.error(message);
    }
  };

  const getStatusColor = (status: any) => {
    // Converts BigInt or Number status to string labels
    const s = Number(status);
    const labels = ['Created', 'InTransit', 'InWarehouse', 'Delivered', 'Rejected'];
    const statusLabel = labels[s] || 'Unknown';
    
    switch (statusLabel) {
      case 'Created': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'InTransit': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30 animate-pulse';
      case 'Delivered': return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'Rejected': return 'bg-red-500/20 text-red-500 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredProducts = (products || []).filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.id.toString().includes(search)
  );

  return (
    <div className="animate-page space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Products</h1>
          <p className="text-gray-400">Manage and track your products on-chain.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 text-black font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-cyan-400 transition-colors"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Create Product"}
        </button>
      </div>

      {showForm && (
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl animate-in fade-in zoom-in duration-200">
          <h2 className="text-xl font-semibold mb-4">Create New Product</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Product Name" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" placeholder="Price (USD)" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={price} onChange={e => setPrice(e.target.value)} />
            <input type="number" placeholder="Quantity" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={quantity} onChange={e => setQuantity(e.target.value)} />
            <input type="text" placeholder="IPFS Image Hash" className="bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-500" value={imageHash} onChange={e => setImageHash(e.target.value)} />
            <textarea placeholder="Description" required className="bg-slate-800 border border-slate-700 rounded-lg p-3 md:col-span-2 outline-none focus:border-cyan-500" value={description} onChange={e => setDescription(e.target.value)} />
            <div className="md:col-span-2 flex justify-end mt-2">
              <TxButton isPending={isPending} type="submit">Create on Blockchain</TxButton>
            </div>
          </form>
        </div>
      )}

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search products..."
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800/50 text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Price (USD)</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                    Connecting to Blockchain...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    No products found. Create one above!
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr 
                    key={product.id.toString()} 
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">#{product.id.toString()}</td>
                    <td className="px-6 py-4">{product.name}</td>
                    <td className="px-6 py-4">${product.price.toString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs border ${getStatusColor(product.status)}`}>
                        {['Created', 'InTransit', 'InWarehouse', 'Delivered', 'Rejected'][Number(product.status)]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/products/${product.id.toString()}`} className="text-cyan-500 hover:underline">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}