import {React, useEffect, useRef, useState} from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../../assets/styles/components/navBar.css';
import { SiDatadog } from "react-icons/si";
import Cart from '../../cart/cart';


const NavBar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pets = useSelector(state => state.cart.pets);
  const notice = useSelector(state => state.cart.notice);
  const noticeWasOpen = useRef(false);
  const adoptionCount = Array.isArray(pets) ? pets.length : 0;

  useEffect(() => {
    if (notice) {
      noticeWasOpen.current = true;
      return;
    }
    if (noticeWasOpen.current) {
      noticeWasOpen.current = false;
      setIsModalOpen(false);
    }
  }, [notice]);

  const handleOpenModal = () => {
    setIsModalOpen(true);
    
  };
  const handleCloseModal = (data) => {
    setIsModalOpen(false);
  };
  return (
    <>
    <nav className="nav-bar">
      <ul className="nav-bar__list">
        <li className="nav-bar__item"><Link to="/" className="nav-bar__link">Inicio</Link></li>
        <li className="nav-bar__item"><Link to="/dogs" className="nav-bar__link">Perros</Link></li>
        <li className="nav-bar__item"><Link to="/cats" className="nav-bar__link">Gatos</Link></li>
        <li className='nav-bar__item'>
          <button
            type="button"
            className="nav-bar__adoption-list-icon"
            onClick={handleOpenModal}
            aria-label={adoptionCount > 0 ? `Lista de adopción, ${adoptionCount}` : "Lista de adopción"}
          >
            <SiDatadog size={40} />
            {adoptionCount > 0 && (
              <span className="nav-bar__adoption-count">{adoptionCount}</span>
            )}
          </button>
        </li>
      </ul>
    </nav>
      {isModalOpen && <Cart onClose={handleCloseModal}/>}
    </>
  );
};

export default NavBar;
