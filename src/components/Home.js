import React, { useState } from 'react'
import Filter from './Filter';
import Products from './Products';
import Cart from './Cart';
import '../index.css';
import data from '../data.json'


function Home() {
    const [item, setItem] = useState(data.products);
    const [sort, setSort] = useState("asc");
    const [brand, setBrand] = useState("")
    const [cartItems, setCartItems] = useState([])
    

    const sortProducts = (event) => {
        const selectedSort = event.target.value;
        setSort(selectedSort);


        const sortedItems = [...data.products];

        if (selectedSort === "asc") {
            sortedItems.sort((a, b) => a.id - b.id);
        } else if (selectedSort === "desc") {
            sortedItems.sort((a, b) => b.id - a.id);
        }

        setItem(sortedItems);
    }

    const filterProducts = (event) => {
        if (event.target.value === "") {
            setBrand(event.target.value);
            setItem(data.products)
        } else {
            setBrand(event.target.value)
            setItem(data.products.filter((product) => product.availablebrand.indexOf(event.target.value) >= 0))
            //fiter 
        }

    }
    const addProducts = (product) => {
        const exist = cartItems.find((element) => element.id === product.id);
        if (exist) {
            setCartItems(
                cartItems.map((element) => element.id === product.id ? { ...exist, qty: exist.qty + 1 } : element)
            )
        } else {
            setCartItems([...cartItems, { ...product, qty: 1 }])
        }
    }
    const removeProducts = (product) => {
        const exist = cartItems.find((element) => element.id === product.id);
        if (exist.qty === 1) {
            setCartItems(cartItems.filter((element) => element.id !== product.id))
        } else {
            setCartItems(
                cartItems.map((element) =>
                    element.id === product.id ? { ...exist, qty: exist.qty - 1 } : element
                )
            );


        }


    }

    return (
        <div className="container">
            <header>
                <a>فروشگاه</a>
            </header>
            <main>
                <div className="content">
                    <div className="main">
                        <Filter count={item.length}
                            sortProducts={sortProducts}
                            brand={brand}
                            filterProducts={filterProducts} />
                        <Products
                            item={item}
                            addProducts={addProducts}
                        />
                    </div>
                    <div className="sidebar">
                        <Cart cartItems={cartItems} removeProducts={removeProducts} />
                    </div>
                </div>
            </main>
            <footer>
                طراح و توسعه توسط من و تو
            </footer>

        </div>

    )
}

export default Home

