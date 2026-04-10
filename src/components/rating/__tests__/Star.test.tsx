import { render, screen } from '@testing-library/react'
import { Star } from '../Star'

describe('Star', () => {
  test('renders without crashing', () => {
    render(<Star />)
    expect(screen.getByTestId('star')).toBeInTheDocument()
  })

  test('renders star', () => {
    render(<Star />)
    expect(screen.getByTestId('white-star')).toBeInTheDocument()
  })

  test('applies custom size correctly', () => {
    render(<Star size={40} />)
    expect(screen.getByTestId('star')).toHaveStyle({ width: '40px', height: '40px' })
  })

  test('has aria-hidden attribute', () => {
    render(<Star />)
    expect(screen.getByTestId('star')).toHaveAttribute('aria-hidden', 'true')
  })
})
