import { useQuery } from '@tanstack/react-query';
import { miningPublicClient } from '../lib/viem/client';
import { contractTools } from '../utils/contracts';
import { contractToolsAbi } from '../utils/contractToolsAbi';

interface ToolMetadata {
  id: number;
  name: string;
  description: string;
  image: string;
}

const TOOL_DEFAULTS: ToolMetadata[] = [
  { id: 0, name: 'GPU', description: 'Speed: 0.042/h', image: '/assets/tools/0.png' },
  { id: 1, name: 'ASIC', description: 'Speed: 0.42/h', image: '/assets/tools/1.png' },
  { id: 2, name: 'FARM', description: 'Speed: 2.42/h', image: '/assets/tools/2.png' },
  { id: 3, name: 'RIG', description: 'Speed: 0.335/h', image: '/assets/tools/3.png' },
  { id: 4, name: 'RACK', description: 'Speed: 5.05/h', image: '/assets/tools/4.png' },
  { id: 5, name: 'CONTAINER', description: 'Speed: 24.2/h', image: '/assets/tools/5.png' },
];

export function useToolMetadata() {
  const { data, isLoading } = useQuery({
    queryKey: ['toolMetadata'],
    queryFn: async (): Promise<ToolMetadata[]> => {
      const count = (await miningPublicClient.readContract({
        address: contractTools.address as `0x${string}`,
        abi: contractToolsAbi,
        functionName: 'nextTokenIdToMint',
        args: [],
      })) as bigint;

      const numTools = Math.min(Number(count), TOOL_DEFAULTS.length);
      return TOOL_DEFAULTS.slice(0, Math.max(numTools, 0)).concat(
        TOOL_DEFAULTS.slice(Math.max(numTools, 0))
      );
    },
    staleTime: 600_000,
  });

  return { toolMetadata: data ?? TOOL_DEFAULTS, isLoading };
}
