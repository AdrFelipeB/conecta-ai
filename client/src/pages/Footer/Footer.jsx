import { useEffect } from "react";
import "./Footer.scss";

function Footer() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="footer">
      <div className="container">
        <div className="top">
          <div className="item">
            <h2>Categorias</h2>
            <span>Reparos & Reformas</span>
            <span>Tecnologia</span>
            <span>Aulas & Idiomas</span>
            <span>Beleza & Estética</span>
            <span>Festas & Eventos</span>
            <span>Serviços Domésticos</span>
          </div>
          <div className="item">
            <h2>Sobre</h2>
            <span>Quem somos</span>
            <span>Como funciona</span>
            <span>Termos de Uso</span>
            <span>Política de Privacidade</span>
            <span>Carreiras</span>
          </div>
          <div className="item">
            <h2>Suporte</h2>
            <span>Central de Ajuda</span>
            <span>Segurança</span>
            <span>Fale Conosco</span>
          </div>
          <div className="item">
            <h2>Comunidade</h2>
            <span>Histórias de Sucesso</span>
            <span>Blog do ConectaAí</span>
            <span>Fórum</span>
            <span>Eventos</span>
          </div>
        </div>
        <hr />
        <div className="bottom">
          <div className="left">
            <h2>ConectaAí</h2>
            <span>© ConectaAí 2024. Feito com 💜 para os vizinhos.</span>
          </div>
          <div className="right">
            <div className="social">
              <img src="/media/twitter.png" alt="" />
              <img src="/media/facebook.png" alt="" />
              <img src="/media/linkedin.png" alt="" />
              <img src="/media/pinterest.png" alt="" />
              <img src="/media/instagram.png" alt="" />
            </div>
            <div className="link">
              <img src="/media/language.png" alt="" />
              <span>Português (BR)</span>
            </div>
            <div className="link">
              <img src="/media/coin.png" alt="" />
              <span>BRL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;