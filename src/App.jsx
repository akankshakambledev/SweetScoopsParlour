import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Products from './components/Products'
import Navbar from './components/Navbar'
import TodaysOffer from './pages/TodaysOffer'
import StoreLocator from './pages/StoreLocator'
import Franchise from './pages/Franchise';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IcecreamDetail from './components/IcecreamDetailPage'
import Login from './components/login'
import ReachUs from './pages/ReachUs'

function App() {

  const products = [
    {
  id: 1,
  name: "Vanilla Delight",
  ingreat: "Fresh Milk, Vanilla Extract, Sugar, Cream",
  price: 99,
  image: "https://www.coldlove.in/cdn/shop/products/vanilaaah-cold-love-ice-cream.jpg?v=1723026418&width=1445"
},
{
  id: 2,
  name: "Chocolate Heaven",
  ingreat: "Cocoa Powder, Dark Chocolate, Fresh Cream, Milk, Sugar",
  price: 119,
  image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/fwe3fh6tbeb2oh3n095t"
},
{
  id: 3,
  name: "Strawberry Bliss",
  ingreat: "Fresh Strawberries, Milk, Cream, Sugar, Vanilla",
  price: 109,
  image: "https://www.nothingbuticecream.com/wp-content/uploads/2025/04/philadelphia-strawberry-ice-cream-ft.jpg"
},
{
  id: 4,
  name: "Mango Magic",
  ingreat: "Alphonso Mango Pulp, Milk, Fresh Cream, Sugar",
  price: 129,
  image: "https://www.funfoodfrolic.com/wp-content/uploads/2020/04/Mango-Ice-Cream-Thumbnail.jpg"
},
{
  id: 5,
  name: "Butterscotch Crunch",
  ingreat: "Caramel Syrup, Butter, Sugar Crystals, Milk, Cream",
  price: 119,
  image: "https://icecreambakery.in/wp-content/uploads/2025/02/butterscotch-ice-cream-recipe.jpg"
},
{
  id: 6,
  name: "Black Currant Dream",
  ingreat: "Black Currant Pulp, Milk, Cream, Sugar, Berry Essence",
  price: 139,
  image: "https://thumbs.dreamstime.com/b/vanilla-ice-cream-black-currant-wooden-bowl-closeup-selective-focus-balls-vanilla-ice-cream-black-currants-99016134.jpg"
},
{
  id: 7,
  name: "Pista Royale",
  ingreat: "Premium Pistachios, Milk, Cream, Sugar, Cardamom",
  price: 149,
  image: "https://5.imimg.com/data5/SELLER/Default/2025/5/511440656/FI/EL/GV/37776596/kesar-pista-ice-cream-250x250.png"
},
{
  id: 8,
  name: "Kesar Kulfi",
  ingreat: "Saffron, Condensed Milk, Cardamom, Sugar, Dry Fruits",
  price: 159,
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSduPEKMYnF8DTMl_dxTB5ASHu5Pysj0S-33ok4F5-BhBTa5HgS98lQO0E&s=10"
},
{
  id: 9,
  name: "Cookie & Cream",
  ingreat: "Chocolate Cookies, Vanilla Cream, Milk, Sugar",
  price: 149,
  image: "https://www.daringgourmet.com/wp-content/uploads/2023/07/Cookies-and-Cream-Ice-Cream-Recipe-8.jpg"
},
{
  id: 10,
  name: "Rainbow Scoop",
  ingreat: "Strawberry, Mango, Blueberry, Vanilla, Milk, Cream",
  price: 169,
  image: "https://insanelygoodrecipes.com/wp-content/uploads/2022/10/Bowl-of-Homemade-Flavored-Sherbet-with-Blueberries-Strawberries-and-Raspberries-500x500.jpg"
},
{
  id: 11,
  name: "Hazelnut Nougat",
  ingreat: "Hazelnuts, Nougat, Milk Chocolate, Cream, Sugar",
  price: 169,
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5f8s7jQKmnGlFJNco2oDPd3dlGSyTu1u8OjRsvaNPE6YDPH6yQHKmnNDE&s=10"
},
{
  id: 12,
  name: "Watermelon Sorbet",
  ingreat: "Fresh Watermelon, Lemon Juice, Sugar Syrup, Mint",
  price: 169,
  image: "https://www.scoopclub.com.au/wp-content/uploads/2019/12/Watermelon-Sorbet-Recipe.jpg"
}
  ];


  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <Routes>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/' element={<Products products={products}></Products>}></Route>

        <Route path='/offer' element={<TodaysOffer />}> </Route>

        <Route path='/store-loc' element={<StoreLocator />}></Route>
        
        <Route path="/franchise" element={<Franchise />} />
        <Route path="/reachus" element={<ReachUs/>}/>
        
        {/* <Franchies /> */}

        <Route path='/details/:ID' element={<IcecreamDetail  products={products} />}></Route>

      </Routes>
      <Footer></Footer>
    </BrowserRouter>
  )
}

export default App