const Header = function({balance}){
    return(
        <div className='row '>
            <div className="col-md-12 text-center">
                <h1>Header Page</h1>
                <h3>Your balance is: {balance}</h3>
            </div>
        </div>
    )
}


export default Header;