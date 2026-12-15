import React, { useState } from "react";
import "../assets/styles/components/card.css";
import Modal from "./modal";
import Button from "./button";

const Card = ({ dataPet, onOpenModal }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const breed = dataPet.breeds && dataPet.breeds.length > 0 ? dataPet.breeds[0] : null;
  const title = breed?.name || dataPet.name || "Mascota en adopción";

  const handleOpenModal = () => {
    setIsModalOpen(true);
    onOpenModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="card__container">
      <img
        src={dataPet.url}
        alt={title}
        className="card__image"
        loading="lazy"
        decoding="async"
        width="300"
        height="200"
      />
      <div className="card__content">
        <h2 className="card__title">{title}</h2>
        <Button onClick={handleOpenModal} />
      </div>
      {isModalOpen && <Modal onClose={handleCloseModal} dataPet={dataPet} />}
    </div>
  );
};

export default Card;
