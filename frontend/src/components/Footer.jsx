import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-brand-text text-brand-bg mt-40'>
      <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] flex flex-col sm:grid grid-cols-[3fr_1fr_1fr_1fr_1fr] gap-14 py-10 text-sm'>
        <div>
            <img src={assets.logo} className='mb-5 w-32 invert' alt="" />
            <p className='w-full md:w-2/3 text-brand-beige'>L'élégance au quotidien. Des produits sélectionnés avec soin pour un style de vie unique.</p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-white'>BOUTIQUE</p>
            <ul className='flex flex-col gap-2 text-brand-beige'>
                <li>Nouveautés</li>
                <li>Meilleures ventes</li>
                <li>Promotions</li>
                <li>Toutes les catégories</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-white'>AIDE</p>
            <ul className='flex flex-col gap-2 text-brand-beige'>
                <li>FAQ</li>
                <li>Livraison & Retours</li>
                <li>Paiement</li>
                <li>Nous contacter</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-white'>À PROPOS</p>
            <ul className='flex flex-col gap-2 text-brand-beige'>
                <li>Notre histoire</li>
                <li>Engagements</li>
                <li>Blog</li>
                <li>Carrières</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-white'>SUIVEZ-NOUS</p>
            <div className='flex gap-4 text-white text-lg'>
                {/* using simple placeholder text for icons if no font-awesome is present */}
                <span className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer hover:text-brand-accent hover:border-brand-accent">In</span>
                <span className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer hover:text-brand-accent hover:border-brand-accent">Fb</span>
                <span className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer hover:text-brand-accent hover:border-brand-accent">Pi</span>
            </div>
        </div>
      </div>
      <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        <hr className='border-brand-beige opacity-20' />
        <p className='py-5 text-sm text-center text-brand-beige'>© 2024 Brand Name. Tous droits réservés.</p>
      </div>
    </div>
  )
}

export default Footer;
