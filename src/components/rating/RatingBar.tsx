import PropTypes from 'prop-types'
import styled from 'styled-components'

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const MutedStar = styled.span`
  color: #9e9e9e;
  font-size: 14px;
  width: 40px;
`

const Track = styled.div`
  height: 20px;
  border-radius: 999px;
  background: #dcdcdc;
  overflow: hidden;
`

const Fill = styled.div<{ $width: number }>`
  height: 100%;
  width: ${(props) => props.$width}%;
  background: #e9c845;
`

const Count = styled.span`
  color: #7f7f7f;
  min-width: 56px;
  text-align: right;
  font-size: 14px;
`

export type RatingBarProps = {
  stars: number
  count: number
  total: number
  maxCount: number
}

const numberFormat = new Intl.NumberFormat('en-US')

export function RatingBar({ stars, count, total, maxCount }: RatingBarProps) {
  const width = Math.min(100, maxCount > 0 ? (count / maxCount) * 100 : 0)

  return (
    <Row role="listitem" aria-label={`${stars} stars, ${count} of ${total} reviews`}>
      <MutedStar aria-hidden="true">{stars}★</MutedStar>
      <Track role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={Math.max(total, 1)} style={{ flex: 1 }}>
        <Fill $width={width} data-testid="rating-bar-fill" />
      </Track>
      <Count>{numberFormat.format(count)}</Count>
    </Row>
  )
}

RatingBar.propTypes = {
  stars: PropTypes.number.isRequired,
  count: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  maxCount: PropTypes.number.isRequired,
}

export default RatingBar
