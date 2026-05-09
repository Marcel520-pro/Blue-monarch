import React, { useContext, useState } from 'react';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const navigate = useNavigate();
  const { backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products, currency } = useContext(ShopContext);
  const [method, setMethod] = useState('cod');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      let orderItems = [];

      Object.keys(cartItems).forEach((itemId) => {
        Object.keys(cartItems[itemId]).forEach((size) => {
          if (cartItems[itemId][size] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === itemId));
            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItems[itemId][size];
              orderItems.push(itemInfo);
            }
          }
        });
      });
      console.log(formData);

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      };

      switch (method) {
        case 'cod':
          const response = await axios.post(`${backendUrl}/api/order/place`, orderData, { headers: { token } });
          if (response.data.success) {
            setCartItems({});
            navigate('/orders');
          } else {
            toast.error(response.data.message);
          }
          break;
        case 'whatsapp':
          let message = "Bonjour, je voudrais passer une commande :\n\n";
          orderItems.forEach((item) => {
            message += `${item.name} - Taille: ${item.size} - Qté: ${item.quantity} - Prix: ${currency}${item.price}\n`;
          });
          message += `\nDétails du client :\nNom: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\n\n`;
          message += `Montant total : ${currency}${getCartAmount() + delivery_fee}`;

          const whatsappNumber = "692624151 "; // Default testing number, replace with actual
          const encodedMessage = encodeURIComponent(message);
          window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');

          setCartItems({});
          navigate('/');
          break;
        default:
          break;
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-brand-beige bg-transparent rounded-sm py-3 px-4 w-full focus:outline-none focus:border-brand-accent transition-colors' type="text" placeholder='First name' />
          <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-brand-beige bg-transparent rounded-sm py-3 px-4 w-full focus:outline-none focus:border-brand-accent transition-colors' type="text" placeholder='Last name' />
        </div>
        <input required onChange={onChangeHandler} name='email' value={formData.email} className='border border-brand-beige bg-transparent rounded-sm py-3 px-4 w-full focus:outline-none focus:border-brand-accent transition-colors' type="email" placeholder='Email address' />
        <input required onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-brand-beige bg-transparent rounded-sm py-3 px-4 w-full focus:outline-none focus:border-brand-accent transition-colors' type="number" placeholder='Phone' />
      </div>
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>

            <div onClick={() => setMethod('stripe')} className={`flex flex-col items-center justify-center gap-2 border p-4 cursor-pointer transition-all min-h-[80px] ${method === 'stripe' ? 'border-[#635BFF] border-2' : 'border-gray-200'}`}>
              <span className={`w-2.5 h-2.5 border rounded-full ${method === 'stripe' ? 'bg-green-400 border-green-500' : 'border-gray-400'}`}></span>
              <img className='h-5' src={assets.stripe_logo} alt="Stripe" />
              <span className='text-gray-400 text-[11px] font-medium uppercase tracking-wide'>Stripe</span>
            </div>

            <div onClick={() => setMethod('razorpay')} className={`flex flex-col items-center justify-center gap-2 border p-4 cursor-pointer transition-all min-h-[80px] ${method === 'razorpay' ? 'border-[#072654] border-2' : 'border-gray-200'}`}>
              <span className={`w-2.5 h-2.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400 border-green-500' : 'border-gray-400'}`}></span>
              <img className='h-5' src={assets.razorpay_logo} alt="Razorpay" />
              <span className='text-gray-400 text-[11px] font-medium uppercase tracking-wide'>Razorpay</span>
            </div>

            <div onClick={() => setMethod('cod')} className={`flex flex-col items-center justify-center gap-2 border p-4 cursor-pointer transition-all min-h-[80px] ${method === 'cod' ? 'border-gray-700 border-2' : 'border-gray-200'}`}>
              <span className={`w-2.5 h-2.5 border rounded-full ${method === 'cod' ? 'bg-green-400 border-green-500' : 'border-gray-400'}`}></span>
              <svg xmlns="http://www.w3.org/2000/svg" className='h-5 w-5 text-gray-500' fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75" />
              </svg>
              <span className='text-gray-400 text-[11px] font-medium uppercase tracking-wide text-center'>Cash on delivery</span>
            </div>

            <div onClick={() => setMethod('whatsapp')} className={`flex flex-col items-center justify-center gap-2 border p-4 cursor-pointer transition-all min-h-[80px] ${method === 'whatsapp' ? 'border-[#25D366] border-2' : 'border-gray-200'}`}>
              <span className={`w-2.5 h-2.5 border rounded-full ${method === 'whatsapp' ? 'bg-green-400 border-green-500' : 'border-gray-400'}`}></span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-5 w-5" fill="none">
                <circle cx="16" cy="16" r="16" fill="#25D366" />
                <path fill="#fff" d="M23.5 8.5A10.47 10.47 0 0 0 16 5.5C10.2 5.5 5.5 10.2 5.5 16c0 1.85.49 3.65 1.41 5.24L5.5 26.5l5.4-1.4A10.45 10.45 0 0 0 16 26.5c5.8 0 10.5-4.7 10.5-10.5 0-2.8-1.09-5.43-3-7.5zm-7.5 16.15a8.7 8.7 0 0 1-4.44-1.22l-.32-.19-3.2.84.85-3.12-.21-.33A8.72 8.72 0 1 1 16 24.65zm4.78-6.53c-.26-.13-1.54-.76-1.78-.85-.24-.08-.41-.13-.58.13-.17.26-.66.85-.81 1.02-.15.17-.3.19-.56.06-.26-.13-1.1-.4-2.1-1.29-.78-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.16.17-.26.26-.43.08-.17.04-.32-.02-.45-.06-.13-.58-1.4-.8-1.91-.21-.5-.43-.43-.58-.44h-.5c-.17 0-.44.06-.67.32-.23.26-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.49-.61 1.7-1.2.21-.59.21-1.1.15-1.2-.07-.1-.24-.16-.5-.29z" />
              </svg>
              <span className='text-gray-400 text-[11px] font-medium uppercase tracking-wide text-center'>Commander via WhatsApp</span>
            </div>

          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-gradient-to-r from-brand-accent to-brand-accentDark text-white hover:opacity-90 transition-all px-16 py-3 text-sm'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
