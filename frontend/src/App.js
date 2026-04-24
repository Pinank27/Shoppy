import './App.css';
import Navbar from './Componets/Navbar/Navbar';
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Componets/Footer/Footer';
import Dashboard from './Componets/Dashbord/Dashboard';
import CompanyDetails from './Componets/FooterPages/CompanyDetails';
import OfficeDetails from './Componets/FooterPages/OfficeDetails';
import AboutDetails from './Componets/FooterPages/AboutDetails';
import ContactDetails from './Componets/FooterPages/ContactDetails';
import men_banner from './Componets/Assets/banner_mens.png';
import women_banner from './Componets/Assets/banner_women.png';
import kid_banner from './Componets/Assets/banner_kids.png';
import MyOrder from './Componets/Dashbord/MyOrder';
import { ShopContext } from './Context/ShopContext';
// import Parent from './Context/Parent';
// import Parent from './Context/Parent';



function App() {
  return (
    <div>
      {/* <Parent> */}
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>
        <Route path='/mens' element={<ShopCategory banner={men_banner} category="men"/>}></Route>
        <Route path='/womens' element={<ShopCategory banner={women_banner} category="women"/>}></Route>
        <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid"/>}></Route>
          <Route path='/product' element={<Product/>}>
            <Route path=':productId' element={<Product/>}></Route>
          </Route>      
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/login' element={<LoginSignup/>}></Route>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='/myorders' element={<MyOrder/>}></Route>
        <Route path='/comapnydetails' element={<CompanyDetails/>}></Route>
        <Route path='/officedetails' element={<OfficeDetails/>}></Route>
        <Route path='/about' element={<AboutDetails/>}></Route>
        <Route path='/contact' element={<ContactDetails/>}></Route>
      </Routes>
      <Footer/>
      {/* <ShopContext/> */}
      </BrowserRouter>
      {/* </Parent> */}
    </div>
  );
}

export default App;
