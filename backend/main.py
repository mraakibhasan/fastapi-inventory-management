from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from models import Product, ProductCreate
from database import db_session
import db_models
from database import engine
from sqlalchemy.orm import Session
from sqlalchemy import text

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # Vite default port is 5173
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db_models.Base.metadata.create_all(bind=engine)

@app.get("/")
def main():
    return {"message": "Hello, World!"}

def get_db():
    db = db_session()
    try:
        yield db
    finally:
        db.close()

@app.get("/products")
def all_products(db: Session = Depends(get_db)):
    products = db.query(db_models.Product).all()

    if not products:
        return {"message": "No products found"}

    return {"products": products}

@app.get("/products/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(db_models.Product).filter(
        db_models.Product.id == product_id
    ).first() or None

    if not product:
        return {"message": "Product not found"}

    return {"product": product}

@app.post("/products")
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    new_product = db_models.Product(**product.model_dump())
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return {"message": "Product created", "product": new_product}


@app.put("/products/{product_id}")
def update_product(product_id: int, product: ProductCreate, db: Session = Depends(get_db)):
    existing_product = db.query(db_models.Product).filter(
        db_models.Product.id == product_id
    ).first()

    if not existing_product:
        return {"message": "Product not found"}

    for field, value in product.model_dump().items():
        setattr(existing_product, field, value)

    db.commit()
    db.refresh(existing_product)
    return {"message": "Product updated", "product": existing_product}
    
@app.delete("/products/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    existing_product = db.query(db_models.Product).filter(
        db_models.Product.id == product_id
    ).first()

    if not existing_product:
        return {"message": "Product not found"}

    db.delete(existing_product)
    db.commit()
    return {"message": "Product deleted"}