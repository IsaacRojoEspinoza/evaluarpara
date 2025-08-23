import React from 'react';
import Image from 'next/image';

export const Icon = () => {
  return (
    <Image
      className="logo"
      src="/logo.png"
      alt="Logotipo de la empresa"
      width={193}
      height={34}
      loading="lazy"
    />
  );
};