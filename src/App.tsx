import styled from 'styled-components'
import RatingCardList from './components/rating-card/RatingCardList'
import { sampleData } from './data/sampleRatings'

const Page = styled.main`
  min-height: 100vh;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`

function App() {
  return (
    <Page>
      <RatingCardList cards={[sampleData]} />
    </Page>
  )
}

export default App
