import React, { useEffect, useState } from 'react'
import './App.css'
import { PAGE_SIZE } from './constants';
import ProductCard from './components/ProductCard';
import Pagination from './components/Pagination';

function App(){

  const [products,setProducts] = useState([]); //Initial state(empty array)
  const [currentPage,setCurrentPage] = useState(0);

  const fetchData = async()=>{
    const api = await fetch("https://dummyjson.com/products?limit=300");
    const response = await api.json();
    //console.log(response);
    setProducts(response.products)
  }

  useEffect(()=>{
     fetchData();
  },[]);

  //Logics:
  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts/PAGE_SIZE); //Here we are calculating this(Working with mathematical operations it will return decimals)
  const start = currentPage * PAGE_SIZE;   //Here current page is 0 then products will start from 0, if current page is 1 then products will start from 10
  const end = start + PAGE_SIZE;

  const handlePageChange = (n)=>{
    setCurrentPage(n);
  };

  const goToNextPage = ()=>{
    setCurrentPage((prev)=>prev+1);
  };

  const goToPreviousPage =()=>{
    setCurrentPage((prev)=>prev-1);
  };

  return !products.length ? (
    <h1>No products found</h1>   //If we will use slice function, this will show the products in one page.
  ) : (
    <div className='App'>
      <h1>Pagination</h1>
      <Pagination
        goToNextPage={goToNextPage}
        goToPreviousPage={goToPreviousPage}
        handlePageChange={handlePageChange}
        noOfPages={noOfPages}
        currentPage={currentPage}
      />
      <div className="products-container">
        {products.slice(start,end).map((p)=>(
           <ProductCard
           key={p.id}
           images={p.thumbnail} 
           title={p.title}
           />
        ))}
      </div>
    </div>
  )
}

export default App