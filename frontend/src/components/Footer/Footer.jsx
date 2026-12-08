import { assets } from "../../assets/assets"
import "./Footer.css"
const Footer = () => {
  return (
    <div className="footer" id="footer">
        <div className="footer-content">
            <div className="footer-content-left">
                <img className="logo" src={assets.kuendakituteslogo} alt="" />
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto culpa blanditiis itaque commodi, explicabo magnam. Consequuntur fuga enim harum magni, repellat ea repellendus incidunt eius hic accusamus iusto est distinctio.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>PATROCÍNIO</h2>
                <ul>
                    <li>Home</li>
                    <li>Sobre nós</li>
                    <li>Entregas</li>
                    <li>Politicas & Privacidade</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>(+244) 939 052 175</li>
                    <li>geralkeunda@gmail.com.ao</li>
                </ul>
            </div>
        </div>
        <hr/>
        <p className="footer-copyright">
           Copyright 2026 @ KuendaKitutes.com - Todos os direitos reservados. 
        </p>
    </div>
  )
}

export default Footer