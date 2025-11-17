const Footer = function({balance}){

    balance= 60000; // children components are not to change pros
    return(
        <div className='row '>
            <div className="col-md-12 text-center">
                <h1>Footer</h1>

                <h3>Your balance is: {balance}</h3>
            </div>
        </div>
    )
}


export default Footer;