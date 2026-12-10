import { useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Entrar");
  return (
    <div className="login-popup">
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-popup-inputs">
          {currState === "Entrar" ? (
            <></>
          ) : (
            <input type="text" placeholder="Nome" required />
          )}
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
        </div>
        <button>
          {currState === "Criar Conta" ? "Crie uma conta" : "Entrar"}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            Para continuar, concordo com os termos e condições de privacidade.
          </p>
        </div>
        {currState === "Entrar" ? (
          <p>
            Criar conta nova? <span onClick={() => setCurrState("Criar Conta")}>Clique aqui</span>
          </p>
        ) : (
          <p>
            Já tem uma conta? <span onClick={() => setCurrState("Entrar")}>Entrar aqui</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
