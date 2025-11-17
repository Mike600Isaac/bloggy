import { useState } from 'react'

const Dashboard = function(){
    // const appMode = 'other';

    const [appMode, setAppMode] = useState("lightmode");

    function lightModeToggle(){
        setAppMode("ligtmode")
    }
    function darkModeToggle(){
        setAppMode("darkmode")
    }

    // do conditional rendering using if else statement 
    if(appMode == "lightmode"){
        return(
            <div className='row bg-light'>
                <div className="col-md-12 text-center">
                    <h1>Dashboard Page</h1>
                    <button className="btn btn-dark" onClick={darkModeToggle}>Dark Mode</button>
                </div>
            </div>
        )
    } else {
        return(
            <div className='row bg-dark text-light'>
                <div className="col-md-12 text-center">
                    <h1>Dashboard Page</h1>
                    <button className="btn btn-light" onClick={lightModeToggle}>Light Mode</button>
                </div>
            </div>
        )
    }
}


export default Dashboard;