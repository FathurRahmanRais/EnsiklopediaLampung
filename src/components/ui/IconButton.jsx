import React from 'react';
import { ArrowLeft, ArrowRight, PawPrint, Star, Search, ShieldCheck } from 'lucide-react';

const renderIcon = (name) => {
  switch (name) {
    case 'arrow-back':
      return <ArrowLeft size={24} />;
    case 'arrow-redo':
      return <ArrowRight size={24} />;
    case 'star':
      return <Star size={24} />;
    case 'search':
      return <Search size={24} />;
    case 'shield-checkmark':
      return <ShieldCheck size={24} />;
    default:
      return <PawPrint size={24} />;
  }
};

const IconButton = ({ name }) => {
  return (
    <div className="wrapper">
      <button style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        {renderIcon(name)}
      </button>
    </div>
  );
};

export default IconButton;