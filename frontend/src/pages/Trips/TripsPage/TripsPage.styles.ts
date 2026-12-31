import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'

export const TripsGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: 24,
  padding: 24,
  maxWidth: 1200,
  margin: '0 auto',
})

export const TripCardRoot = styled(Box)({
  position: 'relative',
  height: 220,
  borderRadius: 16,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(59, 47, 42, 0.15)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 20px rgba(59, 47, 42, 0.25)',
  },
})

export const TripCardOverlay = styled(Box)({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  gap: 4,
  padding: 16,
  background:
    'linear-gradient(to top, rgba(30, 18, 12, 0.85) 0%, rgba(30, 18, 12, 0.60) 45%, rgba(30, 18, 12, 0) 85%)',
  '& .MuiTypography-root': {
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
  },
})

export const TripsHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '32px 24px 0',
  maxWidth: 1200,
  margin: '0 auto',
})

export const EmptyState = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  padding: 64,
  textAlign: 'center',
})

export const TripsToolbar = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  maxWidth: 1200,
  margin: '16px auto 0',
  padding: '0 24px',
})

export const FilterBar = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
})