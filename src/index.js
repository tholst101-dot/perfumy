import ReactDOM from "react-dom/client";
import "./style.css"

import Navbar from './components/Navbar'
import Search from './components/Search'
import Product from './components/Product'
import About from './components/About'
import Footer from './components/Footer'

const root = ReactDOM.createRoot(document.getElementById('root'));



root.render(
<div>
    <Navbar></Navbar>
    <Search></Search>
    <Product></Product>
    <About></About>
    <Footer></Footer>

     </div>);