import { createContext, useState } from "react"; // a function built into react


const ProductsContext = createContext();

const ProductsProvider = ({children}) => {
    //assuming we send a request from an endpoint and it return the data below
    const dummy = [
        {
            id: 1,
            name: 'HP Laptop',
            qty: 5
        },
        {
            id: 2,
            name: 'Dell Laptop',
            qty: 3
        }
    ]
    const[products, setProducts] = useState(dummy);

    return(
        <ProductsContext.Provider value={{products, setProducts}}>
            {children}
        </ProductsContext.Provider>
    )
}

export {ProductsContext,ProductsProvider}