const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());

// Cấu hình kết nối SQL Server
const config = {
    user: 'binh-server',   // User bạn vừa tạo
    password: '123456',    // Password bạn vừa đặt
    server: 'localhost', 
    database: 'OrderTracking',
    options: {
        encrypt: false,
        trustServerCertificate: true 
    }
};

// 1. Kiểm tra kết nối SQL ngay khi khởi động
sql.connect(config).then(pool => {
    if (pool.connected) {
        console.log("✅ Đã kết nối thành công tới SQL Server!");
    }
    return pool;
}).catch(err => {
    console.log("❌ Lỗi kết nối SQL Server:", err.message);
});

// API Tra cứu đơn hàng
app.get('/api/tracking/:maVanDon', async (req, res) => {
    try {
        console.log("🔍 Đang tìm đơn hàng:", req.params.maVanDon); // Log để biết React đã gọi đến nơi
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Sử dụng connection pool toàn cục đã kết nối sẵn
        let pool = await sql.connect(config); 
        
        let result = await pool.request()
            .input('code', sql.VarChar, req.params.maVanDon)
            .query('SELECT * FROM DonHang WHERE MaVanDon = @code');

        console.log("📊 Kết quả tìm thấy:", result.recordset.length, "dòng");

        if (result.recordset.length > 0) {
            res.json(result.recordset[0]);
        } else {
            res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
        }
    } catch (err) {
        console.error("🔥 Lỗi API:", err); // In lỗi chi tiết ra terminal
        res.status(500).send('Lỗi Server: ' + err.message);
    }
});
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 Server API đang chạy tại cổng ${PORT}...`);
});