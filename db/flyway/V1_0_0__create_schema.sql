CREATE TYPE CATEGORY_TYPE AS ENUM ('expense', 'income');

CREATE TABLE category (
  id SERIAL NOT NULL,
  name VARCHAR(100) NOT NULL,
  "type" CATEGORY_TYPE NOT NULL,
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP,
  CONSTRAINT PK_category PRIMARY KEY (id)
);

INSERT INTO category (name, TYPE)
VALUES ('Groceries', 'expense'),
  ('Rent', 'expense'),
  ('Car Payment', 'expense'),
  ('Netflix', 'expense'),
  ('Eating Out', 'expense'),
  ('Fun Stuff', 'expense'),
  ('Payday', 'income');

CREATE TABLE transaction (
  id SERIAL NOT NULL,
  category_id INTEGER NOT NULL,
  amount DECIMAL(10, 2),
  description TEXT,
  date DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP,
  CONSTRAINT PK_test PRIMARY KEY (id),
  CONSTRAINT FK_transaction_category FOREIGN KEY (category_id) REFERENCES category(id)
);