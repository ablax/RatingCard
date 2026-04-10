# Product Rating Card (React + Vite)

Simple product rating card widget built with React, TypeScript, styled-components, PropTypes, and Jest + React Testing Library.

## Features

- Centered rating card layout
- Boxed star row with white stars and yellow/gray box fill
- Rating breakdown bars (5 to 1 stars)
- Basic accessibility support (roles + ARIA labels)
- Unit tests for rating and card components

## Component Structure

- `App`
  - `RatingCardList`
    - `RatingCard`
      - `StarRating`
      - `RatingBreakdown`
        - `RatingBar`

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - build production bundle
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
- `npm test` - run test suite

## Run Locally

```bash
npm install
npm run dev
```
