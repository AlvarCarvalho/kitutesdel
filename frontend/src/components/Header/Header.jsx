import "./Header.css";

const Header = () => {
  return (
    <div className="header" id="inicio">
      <div>
        <div className="header-contents container">
          <h2>Compra aqui seus kitutes favoritos da banda</h2>
          <p>
            Descobre pratos deliciosos feitos com ingredientes frescos e recebe
            os teus kits favoritos onde quer que estejas, com rapidez e sabor em
            cada pedido. Do dia a dia às ocasiões especiais, escolhe o teu prato
            preferido e pede em poucos cliques com entrega rápida e qualidade
            garantida
          </p>
          <a href="#explore-menu">Ver Menu</a>
        </div>
      </div>
    </div>
  );
};

export default Header;
