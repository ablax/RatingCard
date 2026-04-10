import PropTypes from 'prop-types'
import styled from 'styled-components'
import RatingBar from './RatingBar'
import type { DistributionItem } from '../../data/sampleRatings'

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export type RatingBreakdownProps = {
  ratings: DistributionItem[]
}

export function RatingBreakdown({ ratings }: RatingBreakdownProps) {
  const sorted = [...ratings].sort((a, b) => b.stars - a.stars)
  const maxCount = sorted.reduce((max, item) => Math.max(max, item.count), 0)
  const total = sorted.reduce((sum, item) => sum + item.count, 0)

  return (
    <List role="list" aria-label="Rating breakdown by stars">
      {sorted.map((item) => (
        <RatingBar key={item.stars} stars={item.stars} count={item.count} total={total} maxCount={maxCount} />
      ))}
    </List>
  )
}

RatingBreakdown.propTypes = {
  ratings: PropTypes.arrayOf(
    PropTypes.shape({
      stars: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
}

export default RatingBreakdown
