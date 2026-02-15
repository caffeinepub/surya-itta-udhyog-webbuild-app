import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Comment, Order } from '../backend';

// Comments queries
export function useGetComments(limit: number = 10) {
  const { actor, isFetching } = useActor();

  return useQuery<Comment[]>({
    queryKey: ['comments', limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getComments(limit);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateComment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userName, comment }: { userName: string; comment: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.storeComment(userName, comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
  });
}

// Orders mutations
export function useCreateOrder() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (orderData: {
      polygons: number;
      triangles: number;
      volume: number;
      price: number;
      phone: string;
      details: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.storeOrder(
        orderData.polygons,
        orderData.triangles,
        orderData.volume,
        orderData.price,
        orderData.phone,
        orderData.details
      );
    },
  });
}
