# ERP System Backend

Enterprise Resource Planning (ERP) system backend built with NestJS, MongoDB, and comprehensive Swagger documentation.

## 🚀 Features

- **Products Management**: Complete CRUD operations with variants support and tracking types
- **Purchase Receipts**: Purchase order processing with document lifecycle management
- **Sales Management**: Sales order processing with inventory integration
- **Inventory Management**: Real-time stock tracking with serial numbers, lots, and expiration tracking
- **Dashboard**: Business analytics and comprehensive reporting
- **Authentication**: JWT-based secure authentication system
- **Database Seeding**: Pre-configured sample data for development
- **Database Visualization**: PostgreSQL schema for visual database design
- **Swagger Documentation**: Complete API documentation at `/api/docs`
- **ERP Compliance**: Follows standard ERP business rules and document workflows

## 🏗️ Architecture

This project follows a layered architecture pattern:

```
src/
├── common/           # Shared DTOs, constants, interfaces
├── config/           # Configuration files
├── database/         # MongoDB schemas and database module
├── modules/          # Feature modules (Controller → Service → Repository pattern)
│   ├── auth/         # Authentication module
│   ├── products/     # Products management
│   ├── purchase-receipts/  # Purchase receipt processing
│   ├── sales/        # Sales management
│   ├── inventory/    # Inventory tracking
│   └── dashboard/    # Analytics and reporting
└── utils/           # Utility functions
```

Each module follows the standard NestJS pattern:

- **Controller**: HTTP endpoints and request/response handling
- **Service**: Business logic implementation
- **Repository**: Data access layer (MongoDB integration)
- **DTOs**: Data transfer objects with validation
- **Entities**: Data models and interfaces

## 🛠️ Technology Stack

- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with Passport
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest

## 📋 ERP Business Rules

This system implements core ERP principles:

### Document Lifecycle

- **DRAFT**: Editable, no stock impact
- **CONFIRMED**: Immutable, affects inventory
- **CANCELLED**: Reverts stock, preserves audit trail

### Product Tracking Types

- **SIMPLE**: Quantity-only tracking
- **EXPIRABLE**: Tracks expiration dates (FIFO)
- **SERIALIZED**: Individual unit tracking
- **LOT_TRACKED**: Batch/lot management
- **VARIANT**: Parent-child product relationships

### Inventory Rules

- Stock increases only via Purchase Receipts
- Stock decreases only via Sales
- No negative inventory allowed
- Complete audit trail for all movements

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- MongoDB 4.4+
- npm or yarn

### Installation

```bash
# Clone repository
git clone <repository-url>
cd erp

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your MongoDB connection string

# Start MongoDB (if local)
mongod

# Run the application
npm run start:dev
```

### Environment Variables

```bash
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/erp
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h
```

## 📖 API Documentation

Once the application is running, visit:

- **Swagger UI**: http://localhost:3000/api/docs
- **API Base URL**: http://localhost:3000

### Authentication

1. **Login** (No auth required):

   ```bash
   POST /auth/login
   {
     "username": "admin",
     "password": "password123"
   }
   ```

2. **Use Bearer Token**: Add to headers:
   ```
   Authorization: Bearer <your-jwt-token>
   ```

### Key Endpoints

- **Products**: `/products` - CRUD operations with variants
- **Purchase Receipts**: `/purchase-receipts` - Document lifecycle management
- **Sales**: `/sales` - Sales processing with inventory integration
- **Inventory**: `/inventory` - Stock tracking and movements
- **Dashboard**: `/dashboard` - Analytics and reporting

## 🏃‍♂️ Running the Application

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Watch mode
npm run start:debug
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🗃️ Database Seeding

The project includes comprehensive sample data to quickly start development:

### Run Seed Data

```bash
# Start MongoDB
# Make sure your .env has correct MongoDB connection string

# Run database seeding
npm run seed
```

### Sample Data Includes

- **Products**: 10+ products with different tracking types
  - Simple products (Rice, Chairs)
  - Expirable products (Milk, Medicines)
  - Serialized products (iPhone, Laptops)
  - Lot-tracked products (Cement, Paint)
  - Variant products (T-shirts with colors/sizes)

- **Purchase Receipts**: Sample purchase orders with confirmed status
- **Sales**: Sample sales with inventory impact
- **Inventory**: Real-time stock levels in warehouses
- **Serial Numbers**: Individual tracking for electronics
- **Lots**: Batch tracking for construction materials

### Seeding Options

```bash
# Full seed (clears existing data)
npm run seed

# Custom seeding (modify src/database/seed/database.seeder.ts)
```

## 📊 Database Visualization

For visual database design and schema understanding, import the provided PostgreSQL schema to **DrawSQL**:

### Using DrawSQL

1. Visit [https://drawsql.app/](https://drawsql.app/)
2. Create new diagram
3. Import schema file: `database.sql`
4. View interactive database diagram

### Schema File

The `database.sql` file contains:
- Complete table structures
- Relationships and foreign keys
- Indexes for performance
- Comments and documentation
- Sample constraints and checks

### Database Structure

The ERP system uses the following core entities:

```
products ──┐
           ├── purchase_receipt_lines
           ├── sale_lines  
           ├── inventory
           ├── stock_movements
           ├── serial_numbers
           ├── lots
           └── expiration_stock

purchase_receipts ──── purchase_receipt_lines
sales ──── sale_lines
```

**Key Relationships:**
- Products can have variants (parent-child)
- All inventory movements tracked via stock_movements
- Serialized products linked to serial_numbers
- Lot-tracked products linked to lots
- Expirable products linked to expiration_stock

## 🔒 Security Features

- JWT authentication
- Input validation and sanitization
- Request rate limiting (recommended for production)
- CORS enabled
- Environment-based configuration

## 📝 Development Guidelines

1. **Follow ERP Rules**: Always implement proper document lifecycle
2. **Maintain Audit Trail**: Every action must be traceable
3. **Validate Business Logic**: Enforce inventory and tracking rules
4. **Update Swagger**: Document all new endpoints
5. **Write Tests**: Cover business logic and edge cases

## 🚀 Production Deployment

See [NestJS Deployment Documentation](https://docs.nestjs.com/deployment) for detailed deployment guides.

For quick deployment options:

- [NestJS Mau](https://mau.nestjs.com) - Official AWS platform
- Docker containers
- Traditional VPS/cloud providers

## 📄 License

This project is [MIT licensed](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the coding standards and ERP business rules
4. Update documentation and tests
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check the Swagger documentation at `/api/docs`
- Review the ERP business rules section above

---

Built with ❤️ using [NestJS](https://nestjs.com/)

# e2e tests

$ npm run test:e2e

# test coverage

$ npm run test:cov

````

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
````

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
