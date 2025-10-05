const express = require('express');
const mysql   = require('mysql2');

const app = express();
app.use(express.json());

const {
  MYSQL_HOST='db',
  MYSQL_PORT=3306,
  MYSQL_USER='user',
  MYSQL_PASSWORD='password',
  MYSQL_DATABASE='product_db',
  PORT=3000
} = process.env;

let pool;

function connectToDatabase() {
  console.log('[DB] bağlanılıyor...');
  pool = mysql.createPool({
    host: MYSQL_HOST,
    port: MYSQL_PORT,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  pool.getConnection((err, conn) => {
    if (err) { console.error('[DB] bağlantı hatası:', err.message); setTimeout(connectToDatabase, 5000); return; }
    console.log('[DB] bağlantı başarılı.'); conn.release(); startServer();
  });
}

function startServer(){ app.listen(PORT, () => console.log(`[API] ${PORT} portunda.`)); }

app.get('/healthz', (req,res)=>res.json({ok:true}));

app.post('/get-product-status-batch', (req, res) => {
  const { barcodes } = req.body;
  if (!Array.isArray(barcodes) || barcodes.length === 0) {
    return res.status(400).json({ message: 'Barkod listesi gerekli.' });
  }
  if (!pool) return res.status(503).json({ message: 'Veritabanı hazır değil.' });

  // 13 haneli sadece sayısal Code-128 (GTIN/EAN-13) zorunlu
  const only13 = barcodes
    .map(b => String(b || '').trim())
    .filter(b => /^\d{13}$/.test(b));

  const norm = [...new Set(only13)];
  if (norm.length === 0) return res.json({}); // hepsi geçersizse boş dön

  const sql = 'SELECT barcode, product_name, status, location FROM products WHERE barcode IN (?)';
  pool.query(sql, [norm], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Veritabanı hatası.' });
    const map = {};
    rows.forEach(r => {
      map[r.barcode] = { product_name: r.product_name, status: r.status, location: r.location };
    });
    return res.json(map);
  });
});


connectToDatabase();
