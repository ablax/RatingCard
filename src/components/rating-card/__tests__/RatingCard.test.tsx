import { render, screen } from '@testing-library/react'
import RatingCard from '../RatingCard'
import { sampleData } from '../../../data/sampleRatings'

describe('RatingCard', () => {
  test('shows basic texts', () => {
    render(<RatingCard card={sampleData} />)
    expect(screen.getByText('EXCELLENT')).toBeInTheDocument()
    expect(screen.getByText('4.6 OUT OF 5')).toBeInTheDocument()
    expect(screen.getByText(/Product Rating/)).toBeInTheDocument()
  })

  test('shows feefo logo image', () => {
    render(<RatingCard card={sampleData} />)
    expect(screen.getByAltText('Feefo')).toBeInTheDocument()
  })

  test('shows rating rows', () => {
    render(<RatingCard card={sampleData} />)
    expect(screen.getByLabelText('5 stars, 952 of 1232 reviews')).toBeInTheDocument()
    expect(screen.getByLabelText('1 stars, 40 of 1232 reviews')).toBeInTheDocument()
  })
})
