import Header from './components/Invento/Header'
import Create from './components/Invento/Create'
import Products from './components/Invento/Products'
import Footer from './components/Invento/Footer'
import { useEffect, useContext } from 'react'
import { ProductsContext } from './context/ProductsContext'



const Invento = () => {
    const {products} = useContext(ProductsContext)
    // All logics goes here!
    // A state to manage all the products that has been added to inventory


// The state management tool Redux is used to manage state, which is diffcult to use others came in like context API. These are used

useEffect(() => {
    console.log('I ran');
    
}, [products])



    return(
        <div className="container">
            <h1>Root Component</h1>
            
            <Header />
            <Create />

            <Products />
            <Footer />
        </div>
    )
}

export default Invento;