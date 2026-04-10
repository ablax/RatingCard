import { render, screen } from '@testing-library/react'
import { RatingBreakdown } from '../RatingBreakdown'

const ratings = [
  { stars: 1, count: 40 },
  { stars: 5, count: 952 },
  { stars: 3, count: 55 },
  { stars: 4, count: 171 },
  { stars: 2, count: 14 },
]

describe('RatingBreakdown', () => {
  test('renders correct number of bars', () => {
    render(<RatingBreakdown ratings={ratings} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })

  test('sorts ratings in descending order', () => {
    render(<RatingBreakdown ratings={ratings} />)
    const items = screen.getAllByRole('listitem')
    expect(items[0]).toHaveAttribute('aria-label', '5 stars, 952 of 1232 reviews')
  })

  test('calculates maxCount correctly for scaling', () => {
    render(<RatingBreakdown ratings={ratings} />)
    expect(screen.getAllByTestId('rating-bar-fill')[0]).toHaveStyle({ width: '100%' })
  })

  test('has role=list and proper aria-label', () => {
    render(<RatingBreakdown ratings={ratings} />)
    expect(screen.getByRole('list')).toHaveAttribute('aria-label', 'Rating breakdown by stars')
  })

  test('handles empty array', () => {
    render(<RatingBreakdown ratings={[]} />)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  test('handles single rating item', () => {
    render(<RatingBreakdown ratings={[{ stars: 5, count: 10 }]} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })
})
