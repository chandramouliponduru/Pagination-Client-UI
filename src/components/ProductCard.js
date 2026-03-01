const ProductCard = ({title,images})=>{
  return (
    <div className='product-card'>
      <img src={images} alt={title} className='product-img'/>
      <span>{title}</span>
    </div>
  );
};

export default ProductCard;