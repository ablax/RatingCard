import PropTypes from 'prop-types'
import styled from 'styled-components'
import RatingCard from './RatingCard'
import type { RatingCardData } from '../../data/sampleRatings'

const List = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`

type RatingCardListProps = {
  cards: RatingCardData[]
}

function RatingCardList({ cards }: RatingCardListProps) {
  return (
    <List role="list" aria-label="Product rating cards">
      {cards.map((card) => (
        <RatingCard key={card.productName} card={card} />
      ))}
    </List>
  )
}

RatingCardList.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      rating: PropTypes.number.isRequired,
      maxRating: PropTypes.number.isRequired,
      productName: PropTypes.string.isRequired,
      ratings: PropTypes.arrayOf(
        PropTypes.shape({
          stars: PropTypes.number.isRequired,
          count: PropTypes.number.isRequired,
        }).isRequired,
      ).isRequired,
    }).isRequired,
  ).isRequired,
}

export default RatingCardList
