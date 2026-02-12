# GreenVine Market REST API

A RESTful API built with Express.js for managing products and subscriptions for the Urban Harvest project.

## 🚀 Features

- ✅ Complete CRUD operations for products and subscriptions
- ✅ Input validation and error handling
- ✅ Custom middleware (request logging)
- ✅ Modular architecture with Express Router
- ✅ JSON file-based data storage
- ✅ Duplicate prevention
- ✅ Query parameter filtering
- ✅ Professional error responses

## 📁 Project Structure

```
greenvine-api/
├── src/
│   ├── routes/
│   │   ├── products.js          # Product endpoints
│   │   └── subscriptions.js     # Subscription endpoints
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling middleware
│   │   ├── requestLogger.js     # Custom logging middleware
│   │   └── validator.js         # Input validation
│   ├── utils/
│   │   └── fileHandler.js       # JSON file operations
│   └── app.js                   # Express app configuration
├── data/
│   ├── products.json            # Product data store
│   └── subscriptions.json       # Subscription data store
├── server.js                    # Server entry point
├── package.json
└── README.md
```

## 🛠️ Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

4. Server runs at: `http://localhost:3000`

## 📡 API Endpoints

### Products

#### Get All Products
```http
GET /products
```
**Query Parameters:**
- `category` (optional) - Filter by category

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "P001",
      "name": "Organic Tomatoes",
      "category": "Vegetables",
      "price": 3.99,
      "description": "Fresh organic tomatoes",
      "stock": 50,
      "unit": "kg"
    }
  ]
}
```

#### Get Product by ID
```http
GET /products/:id
```

#### Create New Product
```http
POST /products
Content-Type: application/json

{
  "name": "Fresh Carrots",
  "category": "Vegetables",
  "price": 2.99,
  "description": "Locally grown carrots",
  "stock": 100,
  "unit": "kg"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "P003",
    "name": "Fresh Carrots",
    "category": "Vegetables",
    "price": 2.99,
    "createdAt": "2026-01-25T10:30:00Z"
  }
}
```

### Subscriptions

#### Get All Subscriptions
```http
GET /subscriptions
```
**Query Parameters:**
- `plan` (optional) - Filter by plan type (basic, standard, premium)

#### Get Subscription by ID
```http
GET /subscriptions/:id
```

#### Create New Subscription
```http
POST /subscriptions
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "plan": "premium"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Subscription created successfully",
  "data": {
    "id": "S002",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "plan": "premium",
    "subscribedAt": "2026-01-25T10:30:00Z",
    "status": "active"
  }
}
```

## ✅ Validation Rules

### Products
- **name**: Required, non-empty string
- **category**: Required, non-empty string
- **price**: Required, positive number
- **description**: Optional, string
- **stock**: Optional, non-negative integer
- **unit**: Optional, string

### Subscriptions
- **name**: Required, non-empty string
- **email**: Required, valid email format
- **plan**: Required, one of: basic, standard, premium

## 🔒 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error 1", "Detailed error 2"]
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Server Error

## 🧪 Testing with Postman

### Setup
1. Open Postman
2. Create new collection "GreenVine API"
3. Set base URL: `http://localhost:3000`

### Test Cases

#### Test 1: Get All Products
- Method: GET
- URL: `{{base_url}}/products`
- Expected: 200, list of products

#### Test 2: Create Product (Valid)
- Method: POST
- URL: `{{base_url}}/products`
- Body (JSON):
```json
{
  "name": "Fresh Spinach",
  "category": "Vegetables",
  "price": 4.50,
  "stock": 25
}
```
- Expected: 201, product created

#### Test 3: Create Product (Invalid - Missing Price)
- Method: POST
- URL: `{{base_url}}/products`
- Body (JSON):
```json
{
  "name": "Fresh Spinach",
  "category": "Vegetables"
}
```
- Expected: 400, validation error

#### Test 4: Create Subscription
- Method: POST
- URL: `{{base_url}}/subscriptions`
- Body (JSON):
```json
{
  "name": "John Doe",
  "email": "john@test.com",
  "plan": "basic"
}
```
- Expected: 201, subscription created

## 🎯 Key Features Demonstrated

### Express Best Practices
- ✅ Modular routing with Express Router
- ✅ Middleware chaining
- ✅ Separation of concerns
- ✅ Error handling middleware
- ✅ Custom middleware implementation

### API Design
- ✅ RESTful conventions
- ✅ Proper HTTP status codes
- ✅ Consistent JSON responses
- ✅ Input validation
- ✅ Query parameter support

### Code Quality
- ✅ Clear comments and documentation
- ✅ Organized file structure
- ✅ Reusable utility functions
- ✅ Error handling throughout

## 📚 Technologies Used

- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **File System (fs)** - Data persistence

## 👨‍💻 Author

Ushani Perera - Urban Harvest Project
CB014599

---

**Note**: This API uses JSON files for data storage. In production, consider using a proper database (MongoDB, PostgreSQL, etc.).