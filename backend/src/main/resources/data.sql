INSERT INTO categories (name, description) VALUES ('Food', 'Groceries, restaurants, food delivery');
INSERT INTO categories (name, description) VALUES ('Travel', 'Cab, fuel, public transport, flights');
INSERT INTO categories (name, description) VALUES ('Bills', 'Electricity, rent, internet, phone');
INSERT INTO categories (name, description) VALUES ('Entertainment', 'Movies, subscriptions, outings');
INSERT INTO categories (name, description) VALUES ('Shopping', 'Clothes, gadgets, misc purchases');

INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Grocery shopping', 1450.00, '2026-01-05', 'Weekly groceries', 1);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Uber to office', 220.00, '2026-01-08', NULL, 2);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Electricity bill', 1800.00, '2026-01-10', 'January bill', 3);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Movie night', 600.00, '2026-01-14', 'With friends', 4);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('New headphones', 2999.00, '2026-01-20', NULL, 5);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Restaurant dinner', 850.00, '2026-02-02', NULL, 1);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Fuel', 1200.00, '2026-02-06', NULL, 2);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Internet bill', 999.00, '2026-02-10', NULL, 3);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Netflix subscription', 499.00, '2026-02-15', NULL, 4);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Shoes', 2500.00, '2026-03-03', NULL, 5);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Groceries', 1600.00, '2026-03-09', NULL, 1);
INSERT INTO expenses (title, amount, date, notes, category_id) VALUES ('Cab rides', 450.00, '2026-03-18', NULL, 2);
