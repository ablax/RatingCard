import PropTypes from 'prop-types'
import styled from 'styled-components'
import Star from './Star'

const StarsRoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`

const StarBg = styled.span<{ $size: number; $fill: number; $showBackground: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  border: 1px solid #d0d0d0;
  padding: 3px;
  background: ${(props) =>
    props.$showBackground
      ? `linear-gradient(to right, #f3c62f ${props.$fill * 100}%, #d8d8d8 ${props.$fill * 100}%)`
      : '#ffffff'};
  width: ${(props) => props.$size + 10}px;
  height: ${(props) => props.$size + 10}px;
`

export type StarRatingProps = {
  rating: number
  maxStars?: number
  size?: number
  showBackground?: boolean
}

export function StarRating({ rating, maxStars = 5, size = 26, showBackground = false }: StarRatingProps) {
  const safeRating = Math.max(0, Math.min(maxStars, rating))

  return (
    <StarsRoot role="img" aria-label={`${safeRating} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }, (_, i) => {
        const fill = Number(Math.max(0, Math.min(1, safeRating - i)).toFixed(2))
        return (
          <StarBg key={i} $size={size} $fill={fill} $showBackground={showBackground} data-testid="star-box" data-fill={fill}>
            <Star size={size} />
          </StarBg>
        )
      })}
    </StarsRoot>
  )
}

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
  maxStars: PropTypes.number,
  size: PropTypes.number,
  showBackground: PropTypes.bool,
}

export default StarRating
