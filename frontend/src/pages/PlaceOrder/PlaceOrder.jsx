import { useContext } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <form className="place-order" action="">
      <div className="place-order-left">
        <p className="title">Informações sobre a Entrega</p>
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder="Primeiro nome" />
          <input type="text" name="" id="" placeholder="Último nome" />
        </div>
        <input type="text" placeholder="Email" />
        <input type="text" placeholder="Street" />
        <div className="multi-fields">
          <select name="cidade" id="cidade" defaultValue="" required>
            <option value="" disabled>
              Selecione a Cidade
            </option>
            <option value="Luanda">Luanda</option>
            <option value="Benguela">Benguela</option>
            <option value="Huambo">Huambo</option>
            <option value="Lubango">Lubango</option>
            <option value="Cabinda">Cabinda</option>
            <option value="Malanje">Malanje</option>
          </select>
          <input type="text" name="" id="" placeholder="Bairro" />
        </div>
        <div className="multi-fields">
          <input type="text" name="" id="" placeholder="Zip code" />
          <input type="text" name="" id="" placeholder="País" />
        </div>
        <input type="text" placeholder="Telefone" />
      </div>
      <div className="place-order-right">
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
              <p>{getTotalCartAmount() === 0 ? 0 : 2} KZ</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                {getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2} Kz
              </b>
            </div>
          </div>
          <button onClick={() => navigate("/order")}>FAZER PAGAMENTO</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
