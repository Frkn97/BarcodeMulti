CREATE DATABASE IF NOT EXISTS product_db;
USE product_db;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  barcode VARCHAR(255) NOT NULL UNIQUE,
  product_name VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  location VARCHAR(255)
);

INSERT INTO products (barcode, product_name, status, location) VALUES
('1234567890123','Playstation 5 Pro','Stokta','A Deposu, Raf 12'),
('9876543210987','Kablosuz Klavye','Tükendi','B Deposu, Raf 5'),
('4567890123456','Optik Fare','Stokta','A Deposu, Raf 8'),
('1122334455667','USB Bellek 64GB','Sipariş Edildi','Ana Ofis, Kasa 3'),
('9988776655443','HDMI Kablo 2m','Stokta','C Deposu, Raf 1'),
('3344556677889','Akıllı Saat','Üretiliyor','Hat 8');
