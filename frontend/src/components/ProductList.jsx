import React from 'react'

function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-black/40">No products found. Create your first product.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <div 
          key={product.id} 
          className="border border-black/10 rounded-md p-6 hover:border-black/20 transition-colors bg-white"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-black flex-1 pr-4">{product.name}</h3>
            <div className="flex gap-2 flex-shrink-0">
              <button
                className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 border border-black/20 bg-white hover:bg-black/5 h-8 px-3 text-black"
                onClick={() => onEdit(product)}
              >
                Edit
              </button>
              <button
                className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 border border-black/20 bg-white hover:bg-black/5 h-8 px-3 text-black"
                onClick={() => onDelete(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
          <p className="text-sm text-black/60 mb-6 leading-relaxed">{product.description}</p>
          <div className="space-y-2 pt-4 border-t border-black/10">
            <div className="flex justify-between items-center text-sm">
              <span className="text-black/60 font-medium">Price</span>
              <span className="text-black font-semibold">${product.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-black/60 font-medium">Quantity</span>
              <span className="text-black font-semibold">{product.quantity}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-black/60 font-medium">ID</span>
              <span className="text-black/40 font-mono text-xs">#{product.id}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductList
