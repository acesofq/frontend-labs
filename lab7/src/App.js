import logo from './logo.svg';
import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const goodsList = [
    {
        id: 1,
        title: "BMW M5 Competition",
        price: "4 250 000",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Audi RS6 Avant",
        price: "4 600 000",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Mercedes-AMG GT",
        price: "5 100 000",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Porsche 911 Carrera",
        price: "5 800 000",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Tesla Model S Plaid",
        price: "3 750 000",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Volkswagen Golf R",
        price: "1 650 000",
        image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80"
    }
];

function App() {
    return (
        <div className="app-container">
            <section className="task-block">
                <h1 className="section-heading">Завдання 1. Компоненти React (ЛР №4)</h1>
                <Header />
                <Content />
                <Image />
            </section>

            <hr className="divider" />

            <section className="task-block">
                <h1 className="section-heading">Завдання 2. Галерея товарів (Props)</h1>
                <div className="goods-grid">
                    {goodsList.map((item) => (
                        <GoodsCard
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            price={item.price}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default App;