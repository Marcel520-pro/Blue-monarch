import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate} = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  useEffect(()=>{
    if(products.length > 0){
      const tempData = [];
    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item] > 0){
          tempData.push({
            _id: items,
            size : item,
            quantity: cartItems[items][item]
          })
        }
      }
    }
    setCartData(tempData);
    }
    
  }, [cartItems, products])
  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2 = {'CART'}/>
      </div>
      <div>
        {cartData.map((item, index) => {
          const productData = products.find((product)=> product._id === item._id);
          return (
            <div key={index} className='py-6 border-b border-brand-beige/50 text-brand-text grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-6'>
              <div className='flex items-start gap-8'>
                <img src={(productData.image || productData.images)[0]} className='w-20 sm:w-24 object-cover' alt="" />
                <div className='flex flex-col justify-center'>
                  <p className='text-base sm:text-xl font-playfair mb-2'>{productData.name}</p>
                  <div className='flex items-center gap-6 mt-1'>
                    <p className='font-semibold text-lg'>{currency}{productData.price}</p>
                    <p className='px-4 py-1 border border-brand-beige rounded-full text-sm font-medium bg-brand-bg'>{item.size}</p>
                  </div>
                </div>
              </div>
              <input onChange={(e)=> e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id, item.size, Number(e.target.value))} className='border border-brand-beige bg-transparent rounded-sm max-w-16 sm:max-w-20 px-2 py-2 outline-none focus:border-brand-accent transition-colors' type="number" min='1' defaultValue={item.quantity} />
              <img onClick={()=> updateQuantity(item._id, item.size, 0)} src={assets.bin_icon} className='w-5 mr-4 sm:w-6 cursor-pointer hover:opacity-70 transition-opacity' alt="Remove" />
            </div>
          )
        })}
      </div>
      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal/>
          <div className='w-full text-end'>
            <button onClick={()=> navigate('/place-order')} className='bg-gradient-to-r from-brand-accent to-brand-accentDark text-white hover:opacity-90 transition-all text-sm my-8 px-8 py-3'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart;
