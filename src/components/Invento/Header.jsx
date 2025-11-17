import { useContext } from "react"
import { AppNameContext } from "../../context/AppNameContext" // process one of consuming useContext
import { ProductsContext, ProductsProvider } from "../../context/ProductsContext"

export default function Header(){
   const {theme} = useContext(AppNameContext) // process two of consuming useContext
   const {products} = useContext(ProductsContext)


    return(
         <div className="row header" id={theme} >
            <div className="col text-center">
                <h1 className='mb-3'> Product Inventory </h1>
                <button type="button" className="btn btn-primary">
                    Count <span className="badge  mine">{products.length}</span>
                </button>
                <h3>Current Theme: {theme}</h3>  {/* // process three of consuming useContext */}
            </div>
        </div>
    )
}