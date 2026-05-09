import React, { useState, useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';


const Collection = () => {
  const {products, search, showSearch} = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subcategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory = (e) => {
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else{
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if(subcategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else{
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilterAndSort = () => {
    let productsCopy = products.slice();
    if(showSearch && search){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }
    if(category.length > 0){
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }
    if(subcategory.length > 0){
      productsCopy = productsCopy.filter(item => subcategory.includes(item.subcategory))
    }

    switch (sortType){
      case 'low-high':
        setFilterProducts(productsCopy.sort((a,b)=>(a.price-b.price)));
        break;
      case 'high-low':
        setFilterProducts(productsCopy.sort((a,b)=>(b.price-a.price)));
        break;
      default:
        setFilterProducts(productsCopy);
        break;
    }
  }

  useEffect(()=>{
    applyFilterAndSort();
  }, [category, subcategory, search, showSearch, products, sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 py-12'>
      {/*Filter options */}
      <div className='min-w-60'> 
        <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-2xl font-playfair tracking-wide flex items-center cursor-pointer gap-2 text-brand-text'>
          FILTERS
          <img className={`h-3 sm:hidden transition-transform ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p> 
        {/* Category Filter */} 
        <div className={`mt-6 ${showFilter ? '' : 'hidden'} sm:block`}> 
          <p className='mb-4 text-sm font-semibold tracking-wider text-brand-text uppercase'>Categories</p>
          <div className='flex flex-col gap-3 text-sm font-light text-brand-text/80'>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleCategory} value={'Men'}/>Men
            </label>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleCategory} value={'Women'}/>Women
            </label>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleCategory} value={'Kids'}/>Kids
            </label>
          </div>
        </div>
        {/* Subcategory filters */}
        <div className={`mt-10 ${showFilter ? '' : 'hidden'} sm:block`}> 
          <p className='mb-4 text-sm font-semibold tracking-wider text-brand-text uppercase'>Type</p>
          <div className='flex flex-col gap-3 text-sm font-light text-brand-text/80'>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleSubCategory} value={'Topwear'}/>Topwear
            </label>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleSubCategory} value={'Bottomwear'}/>Bottomwear
            </label>
            <label className='flex gap-3 items-center cursor-pointer hover:text-brand-accent transition-colors'>
              <input className='w-4 h-4 accent-brand-accent' type="checkbox" onChange={toggleSubCategory} value={'Winterwear'}/>Winterwear
            </label>
          </div>
        </div>
      </div>

      {/*Right side */}
      <div className='flex-1'>
        <div className='flex justify-between items-center text-base sm:text-2xl mb-8'>
          <Title text1={'ALL'} text2={'COLLECTIONS'}></Title>
          {/*Product sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className="border-b border-brand-beige bg-transparent py-2 text-sm text-brand-text outline-none focus:border-brand-accent cursor-pointer" >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/*Map Products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-10'>
          {filterProducts.map((item, index)=>(
            <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image || item.images} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection;
