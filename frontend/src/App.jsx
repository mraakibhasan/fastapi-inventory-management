import React, { useState, useEffect } from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import Toast from './components/Toast'
import ConfirmDialog from './components/ConfirmDialog'
import { getProducts, createProduct, updateProduct, deleteProduct } from './services/api'

function App() {
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [confirmDialog, setConfirmDialog] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await getProducts()
      setProducts(data.products || [])
    } catch (error) {
      console.error('Error loading products:', error)
      showToast('Failed to load products. Make sure the backend is running on http://localhost:8000', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProduct = async (productData) => {
    try {
      const result = await createProduct(productData)
      await loadProducts()
      setShowForm(false)
      showToast('Product created successfully!', 'success')
    } catch (error) {
      console.error('Error creating product:', error)
      showToast('Failed to create product', 'error')
    }
  }

  const handleUpdateProduct = async (productId, productData) => {
    try {
      await updateProduct(productId, productData)
      await loadProducts()
      setEditingProduct(null)
      setShowForm(false)
      showToast('Product updated successfully!', 'success')
    } catch (error) {
      console.error('Error updating product:', error)
      showToast('Failed to update product', 'error')
    }
  }

  const handleDeleteProduct = async (productId) => {
    setConfirmDialog({
      message: 'Are you sure you want to delete this product?',
      onConfirm: async () => {
        try {
          await deleteProduct(productId)
          await loadProducts()
          setConfirmDialog(null)
          showToast('Product deleted successfully!', 'success')
        } catch (error) {
          console.error('Error deleting product:', error)
          setConfirmDialog(null)
          showToast('Failed to delete product', 'error')
        }
      },
      onCancel: () => setConfirmDialog(null)
    })
  }

  const handleEditClick = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setEditingProduct(null)
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      {confirmDialog && (
        <ConfirmDialog
          message={confirmDialog.message}
          onConfirm={confirmDialog.onConfirm}
          onCancel={confirmDialog.onCancel}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12 border-b border-black/10 pb-8">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-black mb-2">
                Products
              </h1>
              <p className="text-sm text-black/60 font-light">
                Manage your product inventory
              </p>
            </div>
            {!loading && !showForm && (
              <div className="text-right">
                <p className="text-2xl font-semibold text-black">
                  {products.length}
                </p>
                <p className="text-xs text-black/40 font-light">
                  {products.length === 1 ? 'product' : 'products'}
                </p>
              </div>
            )}
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-sm text-black/60">Loading products...</p>
          </div>
        ) : (
          <>
            {!showForm ? (
              <>
                <div className="mb-8">
                  <button 
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 bg-black text-white hover:bg-black/90 h-10 px-4 py-2"
                    onClick={() => setShowForm(true)}
                  >
                    Add Product
                  </button>
                </div>
                <ProductList
                  products={products}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteProduct}
                />
              </>
            ) : (
              <ProductForm
                product={editingProduct}
                onSubmit={editingProduct 
                  ? (data) => handleUpdateProduct(editingProduct.id, data)
                  : handleCreateProduct
                }
                onCancel={handleCancelForm}
                showToast={showToast}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App
