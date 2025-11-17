import Header from './components/Header'
import { Content } from './components/Content'
import Footer from './components/Footer'


export default function Layout(){
    return(
        <>
            <Header />
            <Content />
            <Footer />
        </>
        
    )
}

// The <></> this called react fragment use for rapping html docs