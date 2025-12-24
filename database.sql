-- ERP System Database Schema for DrawSQL
-- This file can be imported to https://drawsql.app/ to visualize the database structure

-- Products table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    barcode VARCHAR(50),
    category VARCHAR(100),
    unit_of_measure VARCHAR(20) NOT NULL,
    tracking_type VARCHAR(20) NOT NULL CHECK (tracking_type IN ('SIMPLE', 'EXPIRABLE', 'SERIALIZED', 'LOT_TRACKED', 'VARIANT')),
    min_stock_level INTEGER DEFAULT 0,
    default_purchase_price DECIMAL(15,2),
    default_sale_price DECIMAL(15,2),
    is_active BOOLEAN DEFAULT true,
    description TEXT,
    
    -- Variant support
    parent_product_id INTEGER REFERENCES products(id),
    is_variant_parent BOOLEAN DEFAULT false,
    variant_attributes JSONB,
    variant_values JSONB,
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(100),
    updated_by VARCHAR(100)
);

-- Purchase receipts table
CREATE TABLE purchase_receipts (
    id SERIAL PRIMARY KEY,
    document_number VARCHAR(50) UNIQUE NOT NULL,
    supplier_id VARCHAR(50),
    supplier_name VARCHAR(255),
    warehouse_id VARCHAR(50) NOT NULL,
    warehouse_name VARCHAR(255),
    receipt_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('DRAFT', 'CONFIRMED', 'CANCELLED')),
    currency VARCHAR(3) DEFAULT 'UZS',
    invoice_number VARCHAR(100),
    total_amount DECIMAL(15,2) NOT NULL,
    
    -- Confirmation tracking
    confirmed_at TIMESTAMP,
    confirmed_by VARCHAR(100),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(100),
    updated_by VARCHAR(100)
);

-- Purchase receipt lines table
CREATE TABLE purchase_receipt_lines (
    id SERIAL PRIMARY KEY,
    purchase_receipt_id INTEGER NOT NULL REFERENCES purchase_receipts(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_name VARCHAR(255) NOT NULL,
    product_sku VARCHAR(100) NOT NULL,
    quantity DECIMAL(15,3) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    total_price DECIMAL(15,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'UZS',
    expiration_date DATE,
    serial_numbers TEXT[], -- Array of serial numbers for serialized items
    lot_code VARCHAR(50)
);

-- Sales table
CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    document_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id VARCHAR(50),
    customer_name VARCHAR(255),
    warehouse_id VARCHAR(50) NOT NULL,
    warehouse_name VARCHAR(255),
    sale_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('DRAFT', 'CONFIRMED', 'CANCELLED')),
    currency VARCHAR(3) DEFAULT 'UZS',
    payment_type VARCHAR(50),
    total_amount DECIMAL(15,2) NOT NULL,
    
    -- Confirmation tracking
    confirmed_at TIMESTAMP,
    confirmed_by VARCHAR(100),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(100),
    updated_by VARCHAR(100)
);

-- Sale lines table
CREATE TABLE sale_lines (
    id SERIAL PRIMARY KEY,
    sale_id INTEGER NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_name VARCHAR(255) NOT NULL,
    product_sku VARCHAR(100) NOT NULL,
    quantity DECIMAL(15,3) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    total_price DECIMAL(15,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'UZS',
    serial_numbers TEXT[], -- Array of serial numbers for serialized items
    lot_codes TEXT[] -- Array of lot codes
);

-- Inventory table
CREATE TABLE inventory (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_sku VARCHAR(100) NOT NULL,
    warehouse_id VARCHAR(50) NOT NULL,
    quantity DECIMAL(15,3) NOT NULL DEFAULT 0,
    available_quantity DECIMAL(15,3) NOT NULL DEFAULT 0,
    reserved_quantity DECIMAL(15,3) NOT NULL DEFAULT 0,
    average_cost DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'UZS',
    last_movement_date TIMESTAMP,
    
    -- Composite unique constraint
    UNIQUE(product_id, warehouse_id),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stock movements table
CREATE TABLE stock_movements (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_sku VARCHAR(100) NOT NULL,
    warehouse_id VARCHAR(50) NOT NULL,
    movement_type VARCHAR(20) NOT NULL CHECK (movement_type IN ('IN', 'OUT', 'TRANSFER', 'ADJUSTMENT')),
    quantity DECIMAL(15,3) NOT NULL,
    reference_type VARCHAR(50), -- 'PURCHASE_RECEIPT', 'SALE', 'ADJUSTMENT', etc.
    reference_id VARCHAR(50),
    reference_number VARCHAR(100),
    unit_cost DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'UZS',
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    
    -- Audit fields
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Serial numbers table (for SERIALIZED tracking)
CREATE TABLE serial_numbers (
    id SERIAL PRIMARY KEY,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_sku VARCHAR(100) NOT NULL,
    warehouse_id VARCHAR(50),
    status VARCHAR(20) NOT NULL CHECK (status IN ('AVAILABLE', 'RESERVED', 'SOLD', 'DAMAGED')),
    purchase_receipt_id INTEGER REFERENCES purchase_receipts(id),
    sale_id INTEGER REFERENCES sales(id),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Lots table (for LOT_TRACKED tracking)
CREATE TABLE lots (
    id SERIAL PRIMARY KEY,
    lot_code VARCHAR(100) NOT NULL,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_sku VARCHAR(100) NOT NULL,
    warehouse_id VARCHAR(50) NOT NULL,
    original_quantity DECIMAL(15,3) NOT NULL,
    remaining_quantity DECIMAL(15,3) NOT NULL,
    expiration_date DATE,
    unit_cost DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'UZS',
    purchase_receipt_id INTEGER REFERENCES purchase_receipts(id),
    
    -- Composite unique constraint
    UNIQUE(lot_code, product_id, warehouse_id),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Expiration stock table (for EXPIRABLE products)
CREATE TABLE expiration_stock (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_sku VARCHAR(100) NOT NULL,
    warehouse_id VARCHAR(50) NOT NULL,
    expiration_date DATE NOT NULL,
    quantity DECIMAL(15,3) NOT NULL,
    unit_cost DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'UZS',
    purchase_receipt_id INTEGER REFERENCES purchase_receipts(id),
    
    -- Audit fields
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_tracking_type ON products(tracking_type);
CREATE INDEX idx_products_parent ON products(parent_product_id);

CREATE INDEX idx_purchase_receipts_number ON purchase_receipts(document_number);
CREATE INDEX idx_purchase_receipts_status ON purchase_receipts(status);
CREATE INDEX idx_purchase_receipts_date ON purchase_receipts(receipt_date);

CREATE INDEX idx_sales_number ON sales(document_number);
CREATE INDEX idx_sales_status ON sales(status);
CREATE INDEX idx_sales_date ON sales(sale_date);

CREATE INDEX idx_inventory_product_warehouse ON inventory(product_id, warehouse_id);
CREATE INDEX idx_inventory_sku ON inventory(product_sku);

CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_type ON stock_movements(movement_type);
CREATE INDEX idx_stock_movements_date ON stock_movements(movement_date);

CREATE INDEX idx_serial_numbers_product ON serial_numbers(product_id);
CREATE INDEX idx_serial_numbers_status ON serial_numbers(status);
CREATE INDEX idx_serial_numbers_serial ON serial_numbers(serial_number);

CREATE INDEX idx_lots_product_warehouse ON lots(product_id, warehouse_id);
CREATE INDEX idx_lots_expiration ON lots(expiration_date);

CREATE INDEX idx_expiration_stock_product ON expiration_stock(product_id);
CREATE INDEX idx_expiration_stock_date ON expiration_stock(expiration_date);

-- Add comments for documentation
COMMENT ON TABLE products IS 'Core product master data with support for variants and different tracking types';
COMMENT ON TABLE purchase_receipts IS 'Purchase receipt documents for receiving goods from suppliers';
COMMENT ON TABLE purchase_receipt_lines IS 'Line items for purchase receipts';
COMMENT ON TABLE sales IS 'Sales documents for selling goods to customers';
COMMENT ON TABLE sale_lines IS 'Line items for sales documents';
COMMENT ON TABLE inventory IS 'Current inventory levels by product and warehouse';
COMMENT ON TABLE stock_movements IS 'Historical record of all stock movements';
COMMENT ON TABLE serial_numbers IS 'Individual serial number tracking for serialized products';
COMMENT ON TABLE lots IS 'Lot/batch tracking for lot-tracked products';
COMMENT ON TABLE expiration_stock IS 'Expiration date tracking for expirable products';

COMMENT ON COLUMN products.tracking_type IS 'Determines how inventory is tracked: SIMPLE, EXPIRABLE, SERIALIZED, LOT_TRACKED, or VARIANT';
COMMENT ON COLUMN purchase_receipts.status IS 'Document status: DRAFT (editable), CONFIRMED (posted to inventory), CANCELLED';
COMMENT ON COLUMN sales.status IS 'Document status: DRAFT (editable), CONFIRMED (posted to inventory), CANCELLED';
COMMENT ON COLUMN stock_movements.movement_type IS 'Type of stock movement: IN (increase), OUT (decrease), TRANSFER, ADJUSTMENT';
