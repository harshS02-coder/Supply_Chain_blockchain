"use client";

import { useReadContract, useWriteContract, useWatchContractEvent } from 'wagmi';
import { SUPPLY_CHAIN_ABI, SUPPLY_CHAIN_ADDRESS } from '@/lib/contracts';

export function useSupplyChain() {
  // 1. READ Logic: Fetching the live list of products
  const { 
    data: products, 
    isLoading, 
    refetch: fetchProducts 
  } = useReadContract({
    address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
    abi: SUPPLY_CHAIN_ABI,
    functionName: 'getAllProducts',
  });

  // 2. WRITE Logic: Using Async version for better manual control
  const { writeContractAsync, isPending, isError, error } = useWriteContract();

  const createProduct = async (name: string, description: string, price: number, quantity: number, imageHash: string) => {
    // We await the actual transaction call here
    return await writeContractAsync({
      address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
      abi: SUPPLY_CHAIN_ABI,
      functionName: 'createProduct',
      args: [
        name, 
        description, 
        BigInt(price || 0), 
        BigInt(quantity || 0), 
        imageHash || ""
      ],
    });
  };

  const transferOwnership = async (productId: number, newOwner: string, location: string, notes: string) => {
    return await writeContractAsync({
      address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
      abi: SUPPLY_CHAIN_ABI,
      functionName: 'transferOwnership',
      args: [BigInt(productId), newOwner as `0x${string}`, location, notes],
    });
  };

  // 3. WATCH Logic: Listen for blockchain events to trigger a table refresh
  useWatchContractEvent({
    address: SUPPLY_CHAIN_ADDRESS as `0x${string}`,
    abi: SUPPLY_CHAIN_ABI,
    eventName: 'ProductCreated',
    onLogs() {
      console.log('⛓️ Event: ProductCreated detected. Refreshing list...');
      fetchProducts();
    },
  });

  return {
    // Data
    products: (products as any[]) || [],
    isLoading,
    fetchProducts,
    
    // Actions
    createProduct,
    transferOwnership,
    
    // States
    isPending,
    isError,
    error,
  };
}