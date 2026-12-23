/* create tables. */
CREATE TABLE Users (
    user_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    user_name VARCHAR NOT NULL,
    user_email VARCHAR NOT NULL UNIQUE,
    user_password VARCHAR NOT NULL,
    utype_id INTEGER NOT NULL,
    PRIMARY KEY (user_id)
);

CREATE TABLE Orders (
    order_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    order_total_price NUMERIC(10, 2) NOT NULL,
    order_datestamp TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_DATE,
    user_id INTEGER NOT NULL,
    PRIMARY KEY (order_id)
);

CREATE TABLE Products (
    product_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    product_name VARCHAR NOT NULL,
    product_description VARCHAR NOT NULL,
    product_price NUMERIC(10, 2) NOT NULL CHECK (product_price >= 0),
    product_total_in_stock INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (product_id)
);

CREATE TABLE Printers (
    printer_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    printer_name VARCHAR NOT NULL,
    printer_registered_datestamp TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT CURRENT_DATE,
    ptype_id INTEGER NOT NULL,
    PRIMARY KEY (printer_id)
);

CREATE TABLE PrinterType (
    ptype_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    ptype_description VARCHAR,
    ptype_name VARCHAR NOT NULL,
    PRIMARY KEY (ptype_id)
);

CREATE TABLE Materials (
    material_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    material_name VARCHAR NOT NULL,
    material_amount INTEGER NOT NULL DEFAULT 0,
    material_color VARCHAR NOT NULL,
    mtype_id INTEGER NOT NULL,
    PRIMARY KEY (material_id)
);

CREATE TABLE MaterialType (
    mtype_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    mtype_name VARCHAR NOT NULL,
    mtype_brand VARCHAR,
    PRIMARY KEY (mtype_id)
);

CREATE TABLE ProductMaterials (
    pmaterial_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    product_id INTEGER NOT NULL,
    material_id INTEGER NOT NULL,
    pmaterial_quantity NUMERIC(10, 2) NOT NULL,
    PRIMARY KEY (pmaterial_id)
);

CREATE TABLE OrderProducts (
    oproduct_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    product_id INTEGER NOT NULL,
    order_id INTEGER NOT NULL,
    oproduct_quantity INTEGER NOT NULL CHECK (oproduct_quantity > 0),
    oproduct_unit_price NUMERIC(10, 2) NOT NULL CHECK (oproduct_unit_price >= 0),
    PRIMARY KEY (oproduct_id)
);

CREATE TABLE UserTypes (
    utype_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    utype_name VARCHAR NOT NULL UNIQUE,
    utype_access_level INTEGER NOT NULL UNIQUE,
    PRIMARY KEY (utype_id)
);


/* create foreign keys. */
ALTER TABLE ProductMaterials
    ADD FOREIGN KEY (material_id)
    REFERENCES Materials (material_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE OrderProducts
    ADD FOREIGN KEY (order_id)
    REFERENCES Orders (order_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE Materials
    ADD FOREIGN KEY (mtype_id)
    REFERENCES MaterialType (mtype_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE ProductMaterials
    ADD FOREIGN KEY (product_id)
    REFERENCES Products (product_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE Printers
    ADD FOREIGN KEY (ptype_id)
    REFERENCES PrinterType (ptype_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE Orders
    ADD FOREIGN KEY (user_id)
    REFERENCES Users (user_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE Users
    ADD FOREIGN KEY (utype_id)
    REFERENCES UserTypes (utype_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

ALTER TABLE OrderProducts
    ADD FOREIGN KEY (product_id)
    REFERENCES Products (product_id)
    ON UPDATE RESTRICT
    ON DELETE RESTRICT;

