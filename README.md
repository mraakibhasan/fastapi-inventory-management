# Product Management System

A full-stack product management application built with FastAPI (backend) and React (frontend). Features a minimalist black and white UI design with elegant toast notifications and confirmation dialogs.

## 🚀 Features

- **Product CRUD Operations**: Create, Read, Update, and Delete products
- **Minimalist UI**: Clean black and white design inspired by shadcn/ui
- **Real-time Notifications**: Toast notifications for success/error messages
- **Confirmation Dialogs**: Elegant modal dialogs for destructive actions
- **Product Count Display**: Real-time product count in the header
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 📁 Project Structure

```
backend/
├── backend/
│   ├── main.py           # FastAPI application and routes
│   ├── models.py         # Pydantic models for request/response
│   ├── db_models.py      # SQLAlchemy database models
│   ├── database.py       # Database connection and session
│   └── requirements.txt  # Python dependencies
└── frontend/
    ├── src/
    │   ├── App.jsx       # Main React component
    │   ├── components/   # React components
    │   │   ├── ProductList.jsx
    │   │   ├── ProductForm.jsx
    │   │   ├── Toast.jsx
    │   │   └── ConfirmDialog.jsx
    │   └── services/
    │       └── api.js     # API service layer
    ├── package.json      # Node.js dependencies
    └── tailwind.config.js # Tailwind CSS configuration
```

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **SQLAlchemy**: SQL toolkit and ORM
- **PostgreSQL**: Relational database
- **Uvicorn**: ASGI server
- **Pydantic**: Data validation using Python type annotations

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests

## 📋 Prerequisites

- Python 3.12+
- Node.js 18+ and npm
- PostgreSQL database
- Git

## 🔧 Installation & Setup

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv env
   ```

3. **Activate the virtual environment:**
   
   **Windows (PowerShell):**
   ```powershell
   .\env\Scripts\Activate.ps1
   ```
   
   **Windows (CMD):**
   ```cmd
   env\Scripts\activate.bat
   ```
   
   **macOS/Linux:**
   ```bash
   source env/bin/activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure Database:**
   
   Update the database connection string in `backend/database.py`:
   ```python
   db_url = "postgresql://username:password@localhost:5432/database_name"
   ```

6. **Create the database:**
   ```sql
   CREATE DATABASE fapi_test_db;
   ```

7. **Run the backend server:**
   ```bash
   cd backend
   uvicorn main:app --reload
   ```
   
   The API will be available at `http://localhost:8000`
   
   API documentation (Swagger UI) is available at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The frontend will be available at `http://localhost:5173` (or `http://localhost:3000`)

## 🎯 API Endpoints

### Products

- `GET /products` - Get all products
- `GET /products/{product_id}` - Get a specific product
- `POST /products` - Create a new product
- `PUT /products/{product_id}` - Update a product
- `DELETE /products/{product_id}` - Delete a product

### Example API Request

**Create Product:**
```bash
curl -X POST "http://localhost:8000/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Name",
    "description": "Product Description",
    "price": 99.99,
    "quantity": 100
  }'
```

## 🗄️ Database Schema

### Products Table

| Column      | Type    | Constraints           |
|-------------|---------|-----------------------|
| id          | Integer | Primary Key, Auto Inc |
| name        | String  | Not Null              |
| description | String  | Not Null              |
| price       | Float   | Not Null              |
| quantity    | Integer | Not Null              |

## 🎨 UI Features

- **Minimalist Design**: Clean black and white color scheme
- **Toast Notifications**: Non-intrusive success/error messages
- **Confirmation Dialogs**: Modal dialogs for delete confirmations
- **Product Cards**: Elegant card-based product display
- **Form Validation**: Client-side validation with error messages
- **Responsive Layout**: Mobile-friendly grid layout

## 🚦 Running the Application

### Development Mode

1. **Start the backend:**
   ```bash
   cd backend/backend
   .\env\Scripts\Activate.ps1  # Windows PowerShell
   uvicorn main:app --reload
   ```

2. **Start the frontend (in a new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📝 Environment Variables

Create a `.env` file in the backend directory (optional):

```env
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

## 🧪 Testing

### Backend API Testing

Visit `http://localhost:8000/docs` for interactive API documentation and testing.

### Frontend Testing

The frontend includes error handling and validation. Test by:
- Creating products with invalid data
- Attempting to delete products
- Updating product information

## 🐛 Troubleshooting

### Backend Issues

**Database Connection Error:**
- Ensure PostgreSQL is running
- Verify database credentials in `database.py`
- Check if the database exists

**Port Already in Use:**
- Change the port: `uvicorn main:app --reload --port 8001`

### Frontend Issues

**CORS Errors:**
- Ensure the backend is running
- Check CORS configuration in `main.py`
- Verify the API URL in `frontend/src/services/api.js`

**Module Not Found:**
- Run `npm install` in the frontend directory
- Delete `node_modules` and `package-lock.json`, then reinstall

## 📦 Dependencies

### Backend Dependencies
- fastapi==0.128.0
- uvicorn==0.40.0
- sqlalchemy==2.0.45
- psycopg2==2.9.11

### Frontend Dependencies
- react: ^18.2.0
- react-dom: ^18.2.0
- axios: ^1.6.0
- tailwindcss: ^3.4.0
- vite: ^5.0.8

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Product Management System - Full Stack Application

---

**Note:** Make sure both the backend and frontend servers are running simultaneously for the application to work properly.

