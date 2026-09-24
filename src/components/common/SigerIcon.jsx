import React from 'react';
import sigerImg from '@/assets/image/siger_ornament_header.png';

const SigerIcon = ({ width = 48, height = 32, className = '', style = {} }) => {
  return (
    <img
      src={sigerImg}
      alt="Siger Lampung Ornament"
      className={className}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        objectFit: 'contain',
        display: 'inline-block',
        verticalAlign: 'middle',
        filter: 'drop-shadow(0 3px 6px rgba(217, 119, 6, 0.35))',
        ...style
      }}
    />
  );
};

export default SigerIcon;
