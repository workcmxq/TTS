# tts_processor.py (Chạy trên cổng 5000)
from flask import Flask, request, send_file
from gtts import gTTS
import os
import io

app = Flask(__name__)

# Tên file tạm thời
TEMP_AUDIO_FILE = "temp_gtts_audio.mp3"

@app.route('/generate_mp3', methods=['POST'])
def generate_mp3():
    """Nhận văn bản và trả về tệp MP3"""
    
    # 1. Kiểm tra dữ liệu đầu vào
    data = request.json
    if not data or 'text' not in data:
        return {"error": "Missing 'text' in request body"}, 400
    
    text_input = data['text']
    
    if not text_input.strip():
        return {"error": "Text cannot be empty"}, 400

    try:
        # 2. Tạo âm thanh bằng gTTS
        # gTTS sẽ tự động stream, ta dùng io.BytesIO để giữ nó trong bộ nhớ
        mp3_fp = io.BytesIO()
        tts = gTTS(text=text_input, lang='vi')
        tts.write_to_fp(mp3_fp)
        mp3_fp.seek(0) # Đặt con trỏ về đầu file

        # 3. Trả về tệp MP3 dưới dạng response
        return send_file(
            mp3_fp, 
            mimetype='audio/mp3',
            as_attachment=True,
            download_name='output_gtts.mp3'
        )

    except Exception as e:
        print(f"Lỗi xử lý gTTS: {e}")
        return {"error": f"Failed to generate audio: {str(e)}"}, 500

if __name__ == '__main__':
    # Chạy trên cổng 5000
    app.run(port=5000, debug=True)