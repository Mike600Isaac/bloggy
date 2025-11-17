import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Greet from './Greet.jsx'
import Layout from './Layout.jsx'
import 'bootstrap/dist/css/bootstrap.css'  //2 ways of including bootstrap
import Blogger from './Blogger.jsx'
import Playground from './Playground.jsx'
import Invento from './Invento.jsx'
import { AppNameProvider } from './context/AppNameContext.jsx'
import { ProductsProvider } from './context/ProductsContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    <Greet /> */}
    <Blogger />
    {/* <Playground /> */}
    {/* <AppNameProvider>
      <ProductsProvider>
        <Invento />
      </ProductsProvider>
    </AppNameProvider> */}
    

  </StrictMode>
)
