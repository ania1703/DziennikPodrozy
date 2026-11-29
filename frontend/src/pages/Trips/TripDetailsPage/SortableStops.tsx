import type { ReactNode } from 'react'
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import Alert from '@mui/material/Alert'
import { useReorderStops } from '../../../api/useReorderStops'
import type { TripStop } from '../../../api/useTripStops'
import { DragHandle } from './TripDetailsPage.styles'

interface SortableStopProps {
  id: number
  sortable: boolean
  children: (dragHandle: ReactNode) => ReactNode
}

function SortableStop({ id, sortable, children }: SortableStopProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const dragHandle = sortable ? (
    <DragHandle
      ref={setActivatorNodeRef}
      type="button"
      {...attributes}
      {...listeners}
      aria-label="Przesuń przystanek"
      onClick={(event) => event.stopPropagation()}
    >
      <DragIndicatorIcon fontSize="small" />
    </DragHandle>
  ) : null

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
        position: 'relative',
        zIndex: isDragging ? 1 : undefined,
      }}
    >
      {children(dragHandle)}
    </div>
  )
}

interface SortableStopsProps {
  tripId: number
  date: string
  stops: TripStop[]
  children: (stop: TripStop, index: number, dragHandle: ReactNode) => ReactNode
}

function SortableStops({ tripId, date, stops, children }: SortableStopsProps) {
  const reorder = useReorderStops(tripId)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const ids = stops.map((stop) => stop.id)

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) {
      return
    }

    const from = ids.indexOf(Number(active.id))
    const to = ids.indexOf(Number(over.id))

    reorder.mutate({ date, stopIds: arrayMove(ids, from, to) })
  }

  return (
    <>
      {reorder.isError && <Alert severity="error">Nie udało się zmienić kolejności.</Alert>}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {stops.map((stop, index) => (
            <SortableStop key={stop.id} id={stop.id} sortable={stops.length > 1}>
              {(dragHandle) => children(stop, index, dragHandle)}
            </SortableStop>
          ))}
        </SortableContext>
      </DndContext>
    </>
  )
}

export default SortableStops