import Header from './components/playground/Header'
import Product from './components/playground/Product'
import Quotes from './components/playground/Quotes'
import Footer from './components/playground/Footer'
import Dashboard from './components/playground/Dashboard'
import Login from './components/playground/Login'

import { use, useState } from 'react' //importing useState 
import Swal from 'sweetalert2'


const Playground = function(){
    const  products = ['Phone','Laptop', 'Radio']

    
const posts = [
    { 
        id: 1,
        title: "Never Give Up",
        summary: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        poster: " Winston Churchill",
        date: "september 30 1967"
    },
    { 
        id: 2,
        title: "Destiny is you",
        summary: "The only person you are destined to become is the person you decide to be.",
        poster: " Ralph Waldo Emerson",
        date: "August 30 1998"
    },
    { 
        id: 3,
        title: "Hardwork is life",
        summary: "The only place you find success before work is in the dictionary",
        poster: "May V. Smith",
        date: "June 30 2000"
    },
    { 
        id: 4,
        title: "Dont Dream it, Work it!",
        summary: "I never dreamed about success. I worked for it",
        poster: "Estée Lauder",
        date: "June 30 2000"
    },
];

var isLoggedIn = true;
// const balance = 1000; //anything that will be changing from time to time we should not put in a variable but a state

// A state is use to keep track of
// updating the state 

// To handle state in REACT we use hook: This was introduced from using component class to functional component.
// Some of those hooks is: useState()

// syntax:
// const [state, setState] = useState()

const [bal, setBal] = useState(0)
const [amount, setAmount] = useState("")

// function deposit() {
//     // setBal(bal+100)
//     if(amount < 1) {

//         Swal.fire({
//             title: 'Error!',
//             text: 'Do you want to continue',
//             icon: 'error',
//             confirmButtonText: 'Cool'
//         })

//     } else {
//     setBal(Number(bal)+Number(amount))
// }
// }


function deposit(){
        
        if (amount<1){
            Swal.fire({
                    title: 'Invalid Amount',
                    text: 'Please enter a valid amount to continue',
                    icon: 'error',
                    confirmButtonText: 'Okay'
                    })
        } else {
            setBal(Number(bal)+Number(amount))

            Swal.fire({
                    title: 'Succassful',
                    text: 'Amount successfully deposited',
                    icon: 'success',
                    confirmButtonText: 'Okay'
                    })

        }
    }

    function withdraw(){
        if (amount > bal){
            Swal.fire({
                title: 'Insufficient Funds',
                text: 'Enter a value less than or equal to your balance',
                icon: 'error',
                confirmButtonText: 'Okay'
                })
        }else{
            setBal(bal-amount)

            Swal.fire({
                    title: 'Succassful',
                    text: 'Amount successfully deposited',
                    icon: 'success',
                    confirmButtonText: 'Okay'
                    })

        }
        
    }



    return(
        <div className="container py-5">
            <Header balance={bal}/>
            <Product products={products}/>
            <Quotes qs={posts} />
            {/* If a user is logged in render dashboard components else  render login component */}
            {
                isLoggedIn ? <Dashboard /> : <Login />
            }
            <Footer balance={bal}/>

            {/* we use onClick={} in inline
            
            Handling Events in REACT: the are two ways;
            
            first is inline creating the function inline
            second is creating a eventHandler
            */}
            <button className='btn btn-danger my-2 mx-1' onClick={() => {withdraw}}>Withdraw</button>
            <input type='number' onChange={(e) => {
                // console.log(e);
                setAmount((e.target.value))
            }} value={amount} /> 
            {/* For react no need for name and ID. To manage input in react we use state. The inputs must have 2 attribute. onChang and Value */}
            <button className='btn btn-primary my-2' onClick={deposit}>Deposit</button> {/* we do not add parenthesis when calling an event in REACT */}

        </div>
    )
}


export default Playground;