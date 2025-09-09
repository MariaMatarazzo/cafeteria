'use client'
import "./Cards.css"
import { boloDePote } from "@/app/data/produtos";
import HeartLike from "./HeartLike";
import useAlert from "../hooks/useAlert";

export default function Cards(){
    const {confirmAlert,doubleAlert} =  useAlert();
    return(
        <section className="cards-section">
            <h1 className="cards-title">Conheça nossos produtos</h1>
            <main className="cards-container">
                {boloDePote.map((product, index)=>(
                   
                <div key={index} className="card">
                    <div className="card-image-wrapper">
                        <img className="card-image" src={product.image} alt={product.title}/>
                    </div>

                <div className="card-content">
                    <div>
                      <div className="texto-btn">
                        <h3 className="card-title">{product.title}</h3>
                         <HeartLike initialcount={product.like} />
                      </div>

            
                        <p className="card-description">{product.description}</p>
                    </div>
                    <button className="card-button"onClick={()=> doubleAlert()}>Comprar : {product.price}</button>
                </div>
                </div>

                ))}
            </main>

        </section>
    )
}