import { render, screen } from '@testing-library/react'
import RatingCardList from '../RatingCardList'
import { sampleData } from '../../../data/sampleRatings'

describe('RatingCardList', () => {
  test('renders list', () => {
    render(<RatingCardList cards={[sampleData]} />)
    expect(screen.getByLabelText('Product rating cards')).toBeInTheDocument()
  })

  test('renders one card per input item', () => {
    render(<RatingCardList cards={[sampleData, { ...sampleData, productName: 'Another Product' }]} />)
    expect(screen.getAllByLabelText(/rating widget$/i)).toHaveLength(2)
  })

  test('renders empty list', () => {
    render(<RatingCardList cards={[]} />)
    expect(screen.getByLabelText('Product rating cards')).toBeInTheDocument()
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })
})
