// const Product = function(props){
const Product = function({products}){

    // what is gotten from a a props is an object
    // to get the data we use dot notation 
    // or destructuring
    // console.log(props.product)
    console.log(products)
    return(
        <div className='row '>
            <div className="col-md-12 text-center">
                <h1>Products List</h1>

                <ul className="list-group"> 
                    {
                       products && products.map(function(product,index){ {/* This ceheck wether there is product before maping through it */}
                            return (<li className="list-group-item" key={index}>{product}</li>)
                        })
                    }
                </ul>
            </div>
        </div>
    )
}


export default Product;