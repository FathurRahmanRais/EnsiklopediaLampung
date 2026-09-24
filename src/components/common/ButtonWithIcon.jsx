import React from 'react';
import { ArrowLeft, ArrowRight, PawPrint, ChevronLeft } from 'lucide-react';

const renderIcon = (icon) => {
  const iconName = Array.isArray(icon) ? icon[0] : icon;
  if (React.isValidElement(iconName)) return iconName;
  
  switch (iconName) {
    case 'arrow-back':
    case 'arrow-back-outline':
    case 'back':
      return <ArrowLeft size={18} />;
    case 'chevron-left':
      return <ChevronLeft size={18} />;
    case 'arrow-redo':
    case 'arrow-forward':
      return <ArrowRight size={18} />;
    case 'paw':
    default:
      return <PawPrint size={18} />;
  }
};

const ButtonWithIcon = ({ icon, name, onClick, id }) => {
  return (
    <button onClick={onClick} id={id} className="button-wrapper wrapper-flex" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
      {renderIcon(icon)}
      { name && (
       <p className="button tiny-bold" style={{ margin: 0 }}>{name}</p>
      )}
    </button>
  );
};

export default ButtonWithIcon;