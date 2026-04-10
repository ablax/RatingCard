import PropTypes from 'prop-types'
import styled from 'styled-components'
import { RatingBreakdown, StarRating } from '../rating'
import type { RatingCardData } from '../../data/sampleRatings'

const Card = styled.article`
  width: 100%;
  max-width: 520px;
  background: #fff;
  border-radius: 18px;
  border: 1px solid #d9d9d9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 26px 28px;
`

const Top = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
`

const Label = styled.h3`
  margin: 0;
  letter-spacing: 3px;
  font-weight: 700;
  font-size: 24px;
`

const Score = styled.p`
  margin: 0;
  font-weight: 500;
  font-size: 16px;
  letter-spacing: 2px;
`

const ProductLine = styled.p`
  margin: 0;
  font-weight: 600;
  color: #4a4a4a;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 22px;
`

const FeefoLogo = styled.img`
  height: 30px;
  width: auto;
`

const Divider = styled.hr`
  border: 0;
  border-top: 1px solid #e5e5e5;
  margin: 22px 0;
`

const Bars = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

type RatingCardProps = {
  card: RatingCardData
}

function RatingCard({ card }: RatingCardProps) {
  return (
    <Card role="listitem" aria-label={`${card.productName} rating widget`}>
      <Top>
        <Label>{card.label}</Label>
        <StarRating rating={card.rating} maxStars={card.maxRating} showBackground />
        <Score>{card.rating} OUT OF {card.maxRating}</Score>
        <ProductLine>
          {card.productName}
          <FeefoLogo
            src="https://s3-eu-west-1.amazonaws.com/tpd/logos/556da82d0000ff00057fdea0/0x0.png"
            alt="Feefo"
            loading="lazy"
          />
        </ProductLine>
      </Top>
      <Divider aria-hidden="true" />
      <Bars>
        <RatingBreakdown ratings={card.ratings} />
      </Bars>
    </Card>
  )
}

RatingCard.propTypes = {
  card: PropTypes.shape({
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
}

export default RatingCard
