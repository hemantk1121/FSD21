# Assignment 2 - Express.js REST API

A REST API built with Express.js containing 100 products.

## Setup

```bash
npm install
npm start
```

Server:
`http://localhost:3000`

## API Routes

### Get all 100 products
`GET /products`

### Get one product
`GET /products/1`

### Add a product
`POST /products`

JSON body:
```json
{
  "name": "Smart Watch",
  "category": "Electronics",
  "price": 2999,
  "stock": 20,
  "description": "A smart watch"
}
```

### Update a product
`PUT /products/1`

### Delete a product
`DELETE /products/1`

The initial API contains exactly 100 products.
