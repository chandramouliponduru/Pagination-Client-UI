const Pagination = ({goToNextPage,goToPreviousPage,handlePageChange,noOfPages,currentPage})=> {
      return (
      <div className='pagination-container'>
        <button disabled={currentPage===0} className='page-number' onClick={()=>goToNextPage()}>◀️</button>
        {[...Array(noOfPages).keys()].map((n)=>(
          <button 
              className={"page-number" + (n===currentPage ? "active" : "")}
              key={n} 
              onClick={()=> handlePageChange(n)}
            >
              {n}
            </button>
        ))}
        <button 
            disabled={currentPage=== noOfPages-1} 
            className='page-number'
            onClick={()=> goToPreviousPage()}
            >▶️
        </button>
      </div>
    );
}

export default Pagination