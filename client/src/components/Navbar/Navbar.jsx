import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRecoilState } from 'recoil';
import { userState } from '../../atoms';
import axiosFetch from "../../utils/axiosFetch";
import "./Navbar.scss";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [currentUser, setCurrentUser] = useRecoilState(userState);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axiosFetch.post("/auth/logout");
      localStorage.removeItem("user");
      setCurrentUser(null);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="navbar active">
      <div className="container">
        <div className="logo">
          {/* MENTOR FIX: Usando <a> (href) ao invés de Link para forçar o refresh da página */}
          <a href="/" className="link">
            <span>ConectaAí</span>
          </a>
        </div>
        
        <div className="links">
          {!currentUser?.isSeller && <span className="text">Anuncie seus serviços</span>}
          
          {currentUser ? (
            <div className="user" onClick={() => setOpen(!open)}>
              <img src={currentUser.image || "/media/noavatar.png"} alt="" />
              <span>{currentUser?.username}</span>
              {open && (
                <div className="options">
                  {currentUser.isSeller && (
                    <>
                      <Link className="link" to="/my-gigs">
                        Meus Anúncios
                      </Link>
                      <Link className="link" to="/organize">
                        Criar Novo Serviço
                      </Link>
                      <hr />
                    </>
                  )}
                  <Link className="link" onClick={handleLogout}>
                    Sair
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="link">Entrar</Link>
              <Link to="/register">
                <button>Cadastrar</button>
              </Link>
            </>
          )}
        </div>
      </div>
      
      <hr />
      <div className="menu">
        <Link className="link menuLink" to="/gigs?search=Reparos">
            Reparos & Obras
        </Link>
        <Link className="link menuLink" to="/gigs?search=Faxina">
            Faxina
        </Link>
        <Link className="link menuLink" to="/gigs?search=Tecnologia">
            Tecnologia
        </Link>
        <Link className="link menuLink" to="/gigs?search=Beleza">
            Beleza
        </Link>
        <Link className="link menuLink" to="/gigs?search=Aulas">
            Aulas
        </Link>
        <Link className="link menuLink" to="/gigs?search=Culinaria">
            Culinária
        </Link>
        <Link className="link menuLink" to="/gigs?search=Mudanças">
            Mudanças
        </Link>
            <Link className="link menuLink" to="/gigs?search=Pets">
            Pets
        </Link>
      </div>
      <hr />
    </div>
  );
};

export default Navbar;