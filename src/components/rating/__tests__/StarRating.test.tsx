import { render, screen } from '@testing-library/react'
import { StarRating } from '../StarRating'

describe('StarRating', () => {
  test('renders correct number of stars', () => {
    render(<StarRating rating={4.6} />)
    expect(screen.getAllByTestId('star')).toHaveLength(5)
  })

  test('calculates partial fill correctly', () => {
    render(<StarRating rating={4.6} />)
    const boxes = screen.getAllByTestId('star-box')
    expect(boxes[4]).toHaveAttribute('data-fill', '0.6')
  })

  test('renders with showBackground prop', () => {
    render(<StarRating rating={3} showBackground />)
    expect(screen.getByRole('img')).toBeInTheDocument()
  })

  test('has correct aria-label', () => {
    render(<StarRating rating={4.6} />)
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', '4.6 out of 5 stars')
  })

  test('handles edge cases rating=0 and rating>5', () => {
    const { rerender } = render(<StarRating rating={0} />)
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', '0 out of 5 stars')
    rerender(<StarRating rating={7} />)
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', '5 out of 5 stars')
  })

  test('applies custom size prop to all stars', () => {
    render(<StarRating rating={5} size={34} />)
    screen.getAllByTestId('star').forEach((item) => {
      expect(item).toHaveStyle({ width: '34px', height: '34px' })
    })
  })
})
