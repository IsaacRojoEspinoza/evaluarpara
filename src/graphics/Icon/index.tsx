import React from 'react';
import Image from 'next/image';

export const Icon = () => {
  return (
    <Image
      src="/favicon.ico"
      alt="Icono personalizado"
      style={{ width: '24px', height: 'auto' }}
      width={100}
      height={48}
      className="object-contain"// Ajusta el tamaño y estilos
    />
  );
};