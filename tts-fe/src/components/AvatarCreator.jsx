// src/components/AvatarCreator.jsx
import React, { useState } from 'react';

const AvatarCreator = () => {
    const [script, setScript] = useState('');
    const [imageFileName, setImageFileName] = useState('');
    const [status, setStatus] = useState('Sẵn sàng...');
    const [videoUrl, setVideoUrl] = useState(null);

    const handleGenerate = () => {
        if (!script || !imageFileName) {
            setStatus("LỖI: Vui lòng nhập Kịch bản và tải lên Ảnh Avatar.");
            setVideoUrl(null);
            return;
        }

        setStatus("Đang xử lý... (Giả lập gọi API Python)");
        setVideoUrl(null);

        // GIẢ LẬP CALL API VÀ CHỜ KẾT QUẢ
        setTimeout(() => {
            const mockVideoPath = "mock_video_avatar.mp4";
            
            // Giả lập thành công
            setStatus(`Tạo video thành công! Tệp: ${mockVideoPath}`);
            // Giả lập đường dẫn video (Bạn cần một server mock để trả về video thực)
            setVideoUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"); 
            
        }, 3000); // Chờ 3 giây để mô phỏng quá trình xử lý
    };

    const handleImageUpload = (event) => {
        if (event.target.files.length > 0) {
            setImageFileName(event.target.files[0].name);
        }
    };

    return (
        <div className="avatar-tool-section">
            <h3>Công Cụ Tạo Video Avatar AI</h3>
            
            {/* Input Kịch bản */}
            <div className="form-group">
                <label>Kịch bản (Text-to-Speech)</label>
                <textarea
                    placeholder="Nhập nội dung bạn muốn Avatar AI nói vào đây..."
                    rows="4"
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', boxSizing: 'border-box', border: '1px solid #30363d', borderRadius: '4px', backgroundColor: '#0d1117', color: '#c9d1d9' }}
                />
            </div>
            
            {/* Input Hình ảnh */}
            <div className="form-group">
                <label>Hình ảnh Avatar (Tải lên ảnh tĩnh)</label>
                <div className="file-input-wrapper">
                    <input type="text" readOnly value={imageFileName || "Chọn tệp ảnh..."} />
                    <label style={{ margin: 0 }}>
                        <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                        <span className="btn btn-secondary" style={{ marginRight: 0 }}>Chọn File</span>
                    </label>
                </div>
            </div>

            <div className="avatar-controls">
                <button className="btn-generate-avatar" onClick={handleGenerate}>
                    Tạo Video Avatar AI
                </button>
            </div>
            
            {/* Output Video và Log */}
            <div className="form-group">
                <label style={{ marginTop: '15px' }}>Video Avatar AI Hoàn chỉnh (.mp4)</label>
                {videoUrl ? (
                    <video controls src={videoUrl} className="video-placeholder" />
                ) : (
                    <div className="video-placeholder">Video Output</div>
                )}
            </div>
            <div className="form-group">
                <label>Thông báo Trạng thái</label>
                <input type="text" readOnly value={status} style={{ color: status.includes('LỖI') ? '#fa7970' : (status.includes('thành công') ? '#3fb950' : '#c9d1d9') }} />
            </div>
        </div>
    );
};

export default AvatarCreator;