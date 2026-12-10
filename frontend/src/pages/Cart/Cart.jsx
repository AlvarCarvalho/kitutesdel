import { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext)
  const navigate = useNavigate();

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Titulo</p>
          <p>Preço</p>
          <p>Quantidade</p>
          <p> Total</p>
          <p>Remover</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{item.price} Kz</p>
                  <p>{cartItems[item._id]}</p>
                  <p>{item.price * cartItems[item._id]}Kz</p>
                  <p onClick={() => removeFromCart(item._id)} className="cross">x</p>
                </div>
                <hr />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Total do carrinho</h2>
          <div>
            <div className="cart-total-details">
                <p>Subtotal</p>
                <p>{getTotalCartAmount()} Kz</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Entrega Grátis</p>
              <p>{getTotalCartAmount()=== 0?0:2} KZ</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+2} Kz</b>
            </div>
          </div>
            <button onClick={() => navigate("/order")}>CONTINUAR PARA VERIFICAR</button>
        </div>  
          <div className="cart-promocode">
            <div>
              <p>Se você tem um código de promoção, Coloque aqui</p>
              <div className="cart-promocode-input">
                  <input type="text" placeholder="código de promoção"/>
                  <button>Submeter</button>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}

export default Cart;
