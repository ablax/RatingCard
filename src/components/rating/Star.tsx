import PropTypes from 'prop-types'
import styled from 'styled-components'

const StarWrap = styled.span<{ $size: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
`

const WhiteStar = styled.span<{ $size: number }>`
  font-size: ${(props) => props.$size}px;
  color: #ffffff;
  line-height: 1;
`

export type StarProps = {
  size?: number
}

export function Star({
  size = 26,
}: StarProps) {
  return (
    <StarWrap $size={size} aria-hidden="true" data-testid="star">
      <WhiteStar $size={size} data-testid="white-star">
        ★
      </WhiteStar>
    </StarWrap>
  )
}

Star.propTypes = {
  size: PropTypes.number,
}

export default Star
