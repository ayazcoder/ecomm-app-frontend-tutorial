import { BrowserRouter } from 'react-router-dom'
import Router from './Router'
import Layout from './components/Layout'

function App() {
  return (
    <>
      <BrowserRouter>
        <Router />
        {/* <Layout/> */}
      </BrowserRouter>
    </>
  )
}

export default App
