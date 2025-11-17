import Header from './pages/Header'
import Hero from './pages/Hero'
import Content from './pages/Content'
import Footer from './pages/Footer'


export default function Blogger(){
    const post = 'post 1'
    const age = 30
    return(
        <>
            <Header />
            <Hero />
            <Content post={post}/>
            <Footer />
        </>
    )
}