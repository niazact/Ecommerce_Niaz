import Header from './components/Header'
import Footer from './components/Footer'
import { Container } from 'react-bootstrap'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import ProductScreen from './screens/ProductScreen'
import ProductList from './components/pages/ProductList'

function App() {

  return (
    <>
     
        
        <main className='py-3'>
          <Container>
            <ProductList/>
          </Container>
        </main>
        <Footer />
     

    </>
  )
}

export default App
