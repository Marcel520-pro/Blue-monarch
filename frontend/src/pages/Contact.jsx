import React, { useState } from 'react'
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';
import { assets } from '../assets/assets';
import { toast } from 'react-toastify';

const Contact = () => {
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    opinion: ''
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFeedbackData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitFeedback = (e) => {
    e.preventDefault();
    console.log('Feedback Submitted:', feedbackData);
    toast.success('Thank you for your feedback!');
    setFeedbackData({ name: '', email: '', opinion: '' });
  };
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>Ngoa Ekelle <br /> Yaoundé, Cameroun </p>
          <p className='text-gray-500'>Tel: +237 653 20 47 61 <br /> Email: marcel.feudjio@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'>Careers at Blue Monarch</p>
          <p className='text-gray-600'>Learn more about our teams and job openings.</p>
          <button className='border border-brand-blue px-8 py-4 text-sm hover:bg-brand-blue hover:text-white text-brand-blue transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>

      <div className='my-16 mb-28'>
        <div className='text-center text-2xl mb-8'>
          <Title text1={'WE VALUE YOUR'} text2={'FEEDBACK'} />
          <p className='text-gray-500 mt-2 text-sm'>Please let us know your opinion, suggestions, or any questions.</p>
        </div>
        <form onSubmit={onSubmitFeedback} className='flex flex-col gap-5 w-full sm:max-w-[600px] mx-auto'>
          <div className='flex gap-5 flex-col sm:flex-row'>
            <input required onChange={onChangeHandler} name='name' value={feedbackData.name} type="text" placeholder='Your Name' className='border border-brand-beige rounded-sm px-4 py-3 w-full outline-none focus:border-brand-accent transition-colors bg-transparent text-brand-text' />
            <input required onChange={onChangeHandler} name='email' value={feedbackData.email} type="email" placeholder='Your Email' className='border border-brand-beige rounded-sm px-4 py-3 w-full outline-none focus:border-brand-accent transition-colors bg-transparent text-brand-text' />
          </div>
          <textarea required onChange={onChangeHandler} name='opinion' value={feedbackData.opinion} placeholder='Your Opinion / Feedback' rows='5' className='border border-brand-beige rounded-sm px-4 py-3 w-full outline-none focus:border-brand-accent transition-colors bg-transparent resize-none text-brand-text'></textarea>
          <div className='text-center mt-2'>
            <button type='submit' className='bg-gradient-to-r from-brand-accent to-brand-accentDark text-white py-3 px-10 text-sm font-semibold tracking-wider hover:opacity-90 transition-all'>SUBMIT FEEDBACK</button>
          </div>
        </form>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default Contact;
