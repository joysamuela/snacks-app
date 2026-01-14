import {Header} from "./Components/Header"
import {Home} from "./Components/Home"
import Menu from "./Components/Menu"
import Footer from "./Components/Footer"
import { Contact } from "./Components/Contact"
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App(){
    return(

        <div className="Home">
          
            <BrowserRouter>
            <Header />
        <Routes>
          <Route path="/" element={<Home></Home>} />
            {/* <Route path="/" element={<Accueil></Accueil>} /> */}
          <Route path="/Menu" element={<Menu></Menu>} /> 
            <Route path="/contact" element={<Contact></Contact>} /> 

        </Routes>
            </BrowserRouter>
             <Footer/>
        
        </div>
    
       
    );
}

export default App
