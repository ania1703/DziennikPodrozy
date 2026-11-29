import { useMutation, useQueryClient } from '@tanstack/react-query'
import axiosClient from './axiosClient'
import { invalidateTrip } from './invalidateTrip'
import type { TripStop } from './useTripStops'

interface ReorderPayload {
  date: string
  stopIds: number[]
}

export function useReorderStops(tripId: number) {
  const queryClient = useQueryClient()
  const queryKey = ['trips', String(tripId), 'stops']

  return useMutation({
    mutationFn: async (payload: ReorderPayload) => {
      await axiosClient.put(`/trips/${tripId}/stops/order`, payload)
    },
    onMutate: async ({ date, stopIds }) => {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<TripStop[]>(queryKey)

      queryClient.setQueryData<TripStop[]>(queryKey, (stops) => {
        if (!stops) {
          return stops
        }

        const reordered = stopIds.map((id) => stops.find((stop) => stop.id === id)!)
        let next = 0

        return stops.map((stop) => (stop.date === date ? reordered[next++] : stop))
      })

      return { previous }
    },
    onError: (_error, _payload, context) => {
      queryClient.setQueryData(queryKey, context?.previous)
    },
    onSettled: () => {
      invalidateTrip(queryClient, tripId)
    },
  })
}