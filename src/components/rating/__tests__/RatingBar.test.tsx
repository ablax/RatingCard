import { render, screen } from '@testing-library/react'
import { RatingBar } from '../RatingBar'

describe('RatingBar', () => {
  test('renders star number correctly', () => {
    render(<RatingBar stars={5} count={952} total={1232} maxCount={952} />)
    expect(screen.getByLabelText('5 stars, 952 of 1232 reviews')).toBeInTheDocument()
  })

  test('renders count correctly', () => {
    render(<RatingBar stars={4} count={171} total={1232} maxCount={952} />)
    expect(screen.getByText('171')).toBeInTheDocument()
  })

  test('calculates progress bar width correctly', () => {
    render(<RatingBar stars={4} count={476} total={1232} maxCount={952} />)
    expect(screen.getByTestId('rating-bar-fill')).toHaveStyle({ width: '50%' })
  })

  test('handles count=0 with empty bar', () => {
    render(<RatingBar stars={1} count={0} total={1232} maxCount={952} />)
    expect(screen.getByTestId('rating-bar-fill')).toHaveStyle({ width: '0%' })
  })

  test('has correct ARIA attributes on progress bar', () => {
    render(<RatingBar stars={5} count={952} total={1232} maxCount={952} />)
    const progress = screen.getByRole('progressbar')
    expect(progress).toHaveAttribute('aria-valuenow', '952')
    expect(progress).toHaveAttribute('aria-valuemin', '0')
    expect(progress).toHaveAttribute('aria-valuemax', '1232')
  })

  test('caps progress bar width at 100%', () => {
    render(<RatingBar stars={5} count={200} total={300} maxCount={100} />)
    expect(screen.getByTestId('rating-bar-fill')).toHaveStyle({ width: '100%' })
  })
})
