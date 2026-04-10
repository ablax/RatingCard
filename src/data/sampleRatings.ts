export type DistributionItem = {
  stars: number
  count: number
}

export type RatingCardData = {
  label: string
  rating: number
  maxRating: number
  productName: string
  ratings: DistributionItem[]
}

export const sampleData: RatingCardData = {
  label: 'EXCELLENT',
  rating: 4.6,
  maxRating: 5,
  productName: 'Product Rating',
  ratings: [
    { stars: 5, count: 952 },
    { stars: 4, count: 171 },
    { stars: 3, count: 55 },
    { stars: 2, count: 14 },
    { stars: 1, count: 40 },
  ],
}
