import "../assets/styles/components/modal.css";
import React from "react";
import { useDispatch } from "react-redux";
import { addToAdopted } from "../redux/Slices/cartSlice";

const fallback = "No disponible";

const asText = (value) => (typeof value === "string" ? value.trim() : "");

const splitTraits = (temperament) => {
  if (!temperament) return [];
  return temperament.split(",").map((trait) => trait.trim()).filter(Boolean);
};

const formatLifeSpan = (value) => {
  const clean = asText(value);
  if (!clean) return fallback;
  if (/año|year/i.test(clean)) return clean;
  return `${clean} años`;
};

const formatMeasure = (value, unit) => {
  if (!value) return "";
  const metric = typeof value === "string" ? value : value.metric || value.imperial;
  return metric ? `${metric} ${unit}` : "";
};

const Modal = ({ onClose, dataPet }) => {
  const dispatch = useDispatch();
  const breed = dataPet.breeds && dataPet.breeds.length > 0 ? dataPet.breeds[0] : null;
  const name = breed?.name || "Nombre no disponible";
  const traits = splitTraits(breed?.temperament);

  const facts = [
    { label: "Origen", value: asText(breed?.origin) || fallback },
    { label: "Esperanza de vida", value: formatLifeSpan(breed?.life_span) },
    asText(breed?.breed_group) ? { label: "Grupo", value: breed.breed_group } : null,
    asText(breed?.bred_for) ? { label: "Criado para", value: breed.bred_for } : null,
    asText(breed?.perfect_for) ? { label: "Ideal para", value: breed.perfect_for } : null,
    asText(breed?.alt_names) ? { label: "Otros nombres", value: breed.alt_names } : null,
    formatMeasure(breed?.weight, "kg") ? { label: "Peso", value: formatMeasure(breed.weight, "kg") } : null,
    formatMeasure(breed?.height, "cm") ? { label: "Altura", value: formatMeasure(breed.height, "cm") } : null,
  ].filter(Boolean);

  const notes = [
    asText(breed?.description) ? { label: "Descripción", value: breed.description } : null,
    asText(breed?.history) ? { label: "Historia", value: breed.history } : null,
  ].filter(Boolean);

  const handleClose = () => {
    onClose();
  };

  const handleAdopt = () => {
    dispatch(addToAdopted({
      id: dataPet.id,
      url: dataPet.url,
      name,
      temperament: breed ? breed.temperament : "Temperamento no disponible",
      life_span: breed ? breed.life_span : "Esperanza de vida no disponible",
      wikipedia_url: breed ? breed.wikipedia_url : "URL de Wikipedia no disponible",
      adopted: true,
    }));
    onClose();
  };

  return (
    <div className="modal__overlay" onClick={handleClose}>
      <div
        className="modal__container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-pet-name"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__layout">
          <img src={dataPet.url} alt={name} className="modal__image" />
          <div className="modal__details">
            <h3 id="modal-pet-name" className="modal__pet-name">{name}</h3>
            <dl className="modal__facts">
              {facts.map((fact) => (
                <div className="modal__fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="modal__fact modal__fact--wide">
                <dt>Temperamento</dt>
                <dd>
                  {traits.length > 0 ? (
                    <ul className="modal__tags">
                      {traits.map((trait) => (
                        <li className="modal__tag" key={trait}>{trait}</li>
                      ))}
                    </ul>
                  ) : (
                    fallback
                  )}
                </dd>
              </div>
              {notes.map((note) => (
                <div className="modal__fact modal__fact--wide" key={note.label}>
                  <dt>{note.label}</dt>
                  <dd>{note.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="modal-container-button">
          <button onClick={handleClose} className="modal__close" type="button">
            Cerrar
          </button>
          <button onClick={handleAdopt} className="modal__adoption" type="button">
            Adoptar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
