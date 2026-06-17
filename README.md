# E-Commerce Web Application

Build a basic online store with product management and order tracking.

## Project Structure

```
ecommerce-web/
├── client/                 # React frontend
│   ├── src/
│   ├── package.json
│   └── .env.example
├── server/                 # Node.js/Express backend
│   ├── src/
│   ├── package.json
│   └── .env.example
├── database/               # MySQL schemas and scripts
│   └── schema.sql
└── package.json           # Monorepo root
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MySQL 8.0+

### Installation

1. Install dependencies:
```bash
yarn install
```

2. Setup environment variables:
   - Copy `.env.example` to `.env` in both `client/` and `server/`
   - Update database credentials in `server/.env`

3. Create MySQL database:
```bash
mysql -u root -p < database/schema.sql
```

### Running Development

```bash
# Run both frontend and backend concurrently
yarn dev

# Or run individually
yarn dev:client      # React at http://localhost:3000
yarn dev:server      # Express at http://localhost:5000
```

### Building for Production

```bash
yarn build
```

## Key Features

✓ Product catalog with search and filtering
✓ User authentication (Admin/User roles)  
✓ Shopping cart and checkout
✓ Order management and tracking
✓ Admin dashboard for product management
✓ RESTful API backend
✓ MySQL database integration

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users & Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (Admin)

## Technology Stack

- **Frontend**: React 18, React Router 6, Axios
- **Backend**: Express.js, Node.js
- **Database**: MySQL
- **Authentication**: JWT tokens
- **Development**: ESLint, Prettier, Nodemon
