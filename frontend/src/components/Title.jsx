import React from 'react';

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex flex-col items-center mb-6">
      <p className="font-playfair text-brand-text text-3xl sm:text-4xl tracking-wide mb-3">
        <span className="font-light">{text1}</span> <span className="font-medium">{text2}</span>
      </p>
      <p className="w-16 h-[2px] bg-brand-beige"></p>
    </div>
  );
};

export default Title;
