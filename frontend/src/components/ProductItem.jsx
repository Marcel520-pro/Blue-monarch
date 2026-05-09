import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext); 

  // Ensure `image` is an array and has at least one element
  const productImage = Array.isArray(image) && image.length > 0 ? image[0] : "placeholder.jpg";

  return (
    <Link className='group text-brand-text cursor-pointer block' to={id ? `/product/${id}` : '#'}>
      <div className='overflow-hidden relative bg-brand-bg rounded-sm'>
        <img className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105' src={productImage} alt={name || "Product"} />
      </div>
      <div className='pt-5'>
        <p className='font-playfair text-lg leading-tight mb-2'>{name || "No Name"}</p>
        <p className='text-sm font-semibold text-brand-text/80 tracking-wide'>{currency ? currency + price : "Price Not Available"}</p>
      </div>
    </Link>
  );
};

export default ProductItem;
