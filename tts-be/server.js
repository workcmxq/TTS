// server.js (API Gateway Node.js)
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch'); // Đảm bảo sử dụng version 2.6.1 nếu dùng require()

const app = express();
const NODE_PORT = 8001; 
const PYTHON_API_URL = 'http://127.0.0.1:5000/generate_mp3'; 

// --- CẤU HÌNH MIDDLEWARE ---
app.use(express.json()); // Đọc JSON body
app.use(cors({
    origin: 'http://localhost:5173' // Cho phép React Front-end
}));

// --- ENDPOINT TTS (Node.js) ---
app.post('/api/convert_tts', async (req, res) => {
    const { text } = req.body;

    if (!text || text.length === 0) {
        return res.status(400).send({ error: 'Vui lòng cung cấp văn bản.' });
    }

    try {
        // 1. Chuyển tiếp Request sang Python (gTTS Processor)
        const pythonResponse = await fetch(PYTHON_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: text }) // Gửi văn bản
        });

        if (!pythonResponse.ok) {
            // Xử lý lỗi từ Python (Ví dụ: Python không chạy, hoặc gTTS gặp lỗi)
            const error = await pythonResponse.json();
            return res.status(pythonResponse.status).send({ error: error.error || 'Python processing failed.' });
        }

        // 2. Chuyển tiếp tệp MP3 từ Python về React (QUAN TRỌNG)
        
        // Lấy Content-Disposition Header từ Python để đặt tên file tải xuống
        const contentDisposition = pythonResponse.headers.get('Content-Disposition');

        // Thiết lập Headers cho trình duyệt
        res.set({
            'Content-Type': 'audio/mp3',
            'Content-Disposition': contentDisposition || 'attachment; filename="output_gtts.mp3"'
        });

        // Pipe (truyền tải) dữ liệu trực tiếp từ Python Response Stream sang Node.js Response
        pythonResponse.body.pipe(res);

    } catch (error) {
        console.error('LỖI KẾT NỐI API PYTHON HOẶC XỬ LÝ:', error.message);
        
        // Lỗi thường là ECONNREFUSED nếu Python server chưa chạy
        if (error.code === 'ECONNREFUSED') {
             return res.status(503).send({ error: 'Dịch vụ Python (cổng 5000) không hoạt động.' });
        }
        
        res.status(500).send({ error: 'Lỗi không xác định ở API Gateway Node.js.' });
    }
});

app.listen(NODE_PORT, () => {
    console.log(`API Gateway Node.js đang chạy tại http://localhost:${NODE_PORT}`);
});