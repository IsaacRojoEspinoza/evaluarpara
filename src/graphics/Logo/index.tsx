import React from 'react';
import Image from 'next/image';


export const Logo = () => {
  return (
    <Image
      src="/logo.svg"
      alt="Logo personalizado"
      style={{ width: '150px', height: 'auto' }}
      width={100}
      height={48}
      className="object-contain" // Ajusta según tu SVG original
    />
  );
};