import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdPets } from "react-icons/md";
import { clearNotice } from "../redux/Slices/cartSlice";
import "../assets/styles/components/adoptionAlert.css";

const AdoptionAlert = () => {
  const notice = useSelector((state) => state.cart.notice);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const closeAlert = () => {
    dispatch(clearNotice());
    navigate("/");
  };

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(closeAlert, 5200);
    return () => clearTimeout(timer);
  }, [notice, dispatch, navigate]);

  if (!notice) return null;

  const name = notice.name || "Tu mascota";
  const title = notice.title || (notice.alreadyListed ? "Sigue con la adopción" : "¡Listo, diste el primer paso!");
  const text = notice.text || (notice.alreadyListed
    ? `${name} ya estaba en tu lista. Sigue con el proceso: visita el refugio para conocerlo en persona y llena la solicitud de adopción.`
    : `${name} ya está en tu lista de adopción. Siguiente paso: visita el refugio para conocerlo en persona y llena la solicitud de adopción.`);

  return (
    <div className="adoption-alert" role="status" aria-live="polite">
      <MdPets className="adoption-alert__icon" aria-hidden="true" />
      <div className="adoption-alert__content">
        <p className="adoption-alert__title">{title}</p>
        <p className="adoption-alert__text">{text}</p>
      </div>
      <button type="button" className="adoption-alert__close" onClick={closeAlert}>
        Cerrar
      </button>
    </div>
  );
};

export default AdoptionAlert;
