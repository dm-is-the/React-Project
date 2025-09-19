import React from 'react';
import './CharacterCard.css';

const CharacterCard = ({ name, alias, image }) => {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <div className="card-content">
        <h2>{name}</h2>
        <p>{alias}</p>
      </div>
    </div>
  );
};

export default CharacterCard;
