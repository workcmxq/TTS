// src/components/LeftPanel.jsx
import React, { useState } from 'react'; // Đã thêm useState vào import!

// Giả lập icon và dữ liệu (KHÔNG THAY ĐỔI)
const CogIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/></svg>;
const MicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/></svg>;
const SettingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12.936 8.356a.555.555 0 0 0-.417-.54l-1.926-.35c-.171-.03-.314-.14-.408-.311L8.91 3.593a.525.525 0 0 0-.916 0L6.825 5.155c-.094.17-.237.28-.408.311l-1.926.35c-.198.036-.299.274-.187.437l1.378 1.902c.08.11.127.247.127.382 0 .135-.047.272-.127.382l-1.378 1.902c-.112.163-.01.401.187.437l1.926.35c.171.03.314.14.408.311L7.994 13.407c.094.17.237.28.408.311l1.926.35c.198.036.299-.274.187-.437l-1.378-1.902c-.08-.11-.127-.247-.127-.382 0-.135.047-.272.127-.382z"/></svg>;
const VolumeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M11.536 1.79L10.368 0.778C9.64 0.285 8.784 0 7.828 0H1C0.448 0 0 0.448 0 1v14C0 15.552 0.448 16 1 16h6.828c0.956 0 1.812-0.285 2.54-0.778L11.536 14.21C12.16 13.792 12.5 13.064 12.5 12.288V3.712C12.5 2.936 12.16 2.208 11.536 1.79zM1 1v14h6.828c0.552 0 1.056-0.16 1.488-0.456L11.536 13.21c0.232-0.152 0.464-0.344 0.464-0.928V3.712c0-0.584-0.232-0.776-0.464-0.928L9.316 1.456C8.884 1.16 8.38 1 7.828 1H1z"/></svg>;
const ControlIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 1 0 8 8A8 8 0 0 0 8 0m0 14A6 6 0 1 1 8 2a6 6 0 0 1 0 12M5.5 7.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1H6a.5.5 0 0 1-.5-.5"/></svg>;
const RocketIcon = () => <span style={{ marginRight: '5px' }}>🚀</span>;
const GiftIcon = () => <span style={{ marginRight: '5px' }}>💰</span>; 
const StopIcon = () => <span style={{ marginRight: '5px', transform: 'scaleX(-1)' }}>🚀</span>;

const mockVoices = [
    { id: 'brain', name: 'Brian (nPczCjZlZd...)' },
    { id: 'voice-2', name: 'Giọng Nữ Việt Nam' },
    { id: 'voice-3', name: 'Giọng Nam Trầm' },
];

// Sub-component: Chọn Giọng Đọc (Left column part 1)
const VoiceSelectionSection = () => (
    <div>
        <h4 className="section-header"><VolumeIcon /> Chọn giọng đọc</h4>
        <div className="voice-selection-group">
            <div className="form-group">
                <label>Voice ID: chọn trên Elevenlabs</label>
                <div className="voice-input-group">
                    <input type="text" defaultValue="excds4512HNsmjmdj25d" />
                    <button className="btn btn-view">Xem</button>
                </div>
            </div>
            <div className="form-group">
                <button className="btn btn-use">Sử Dụng</button>
            </div>
            <div className="form-group">
                <label>Giọng Nói</label>
                <select>
                    {mockVoices.map(voice => (
                        <option key={voice.id} value={voice.id}>{voice.name}</option>
                    ))}
                </select>
            </div>
            <p className="voice-info">Middle-aged man with a resonant and comforting tone. Great for narrations and advertisements.</p>
            <div className="form-group">
                <label>Ngôn Ngữ Giọng Nói</label>
                <select>
                    <option>Tiếng Việt</option>
                    <option>English</option>
                </select>
            </div>
        </div>
    </div>
);

// Sub-component: Cài Đặt Giọng (Right column part 1)
const VoiceSettingsSection = () => (
    <div>
        <h4 className="section-header"><MicIcon /> Cài đặt giọng</h4>
        <div className="slider-group">
            <label><span>Khoảng ngắt nghỉ:</span> <span>150ms</span></label>
            <input type="range" min="0" max="500" defaultValue="150" />
        </div>
        <div className="slider-group">
            <label><span>Stability:</span> <span>0.50</span></label>
            <input type="range" min="0" max="1" step="0.01" defaultValue="0.50" />
        </div>
        <div className="slider-group">
            <label><span>Similarity:</span> <span>0.75</span></label>
            <input type="range" min="0" max="1" step="0.01" defaultValue="0.75" />
        </div>
        <div className="slider-group">
            <label><span>Tốc độ:</span> <span>1.00</span></label>
            <input type="range" min="0.5" max="2.0" step="0.05" defaultValue="1.00" />
        </div>
    </div>
);

// Sub-component: Cài Đặt Lưu File
const GeneralSettingsSection = () => (
    <div style={{ marginTop: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 className="section-header" style={{ marginBottom: '15px' }}><SettingIcon /> Cài Đặt</h4>
            <div className="social-icons">
                <span style={{ color: '#58a6ff' }}>f</span>
                <span style={{ color: '#fa7970' }}>▶</span>
                <span style={{ color: '#f7a900' }}>★</span>
            </div>
        </div>
        <div className="settings-group">
            <input type="text" defaultValue="C:/Users/Admin/Desktop/output" />
            <button className="btn btn-secondary" style={{ backgroundColor: '#0d6efd', color: 'white' }}>Chọn Nơi Lưu</button>
        </div>
    </div>
);

// Bắt đầu định nghĩa component chính
const LeftPanel = () => {
    // === KHAI BÁO STATE VÀ LOGIC BÊN TRONG COMPONENT (Đã sửa) ===
    const [statusText, setStatusText] = useState('');
    const [textToSpeak, setTextToSpeak] = useState('Chào bạn, đây là kiểm tra gTTS tiếng Việt.');
    
    const NODE_API_ENDPOINT = "http://localhost:8001/api/convert_tts";

    const handleConvert = async () => {
        if (textToSpeak.length < 5) {
            setStatusText("LỖI: Kịch bản quá ngắn hoặc chưa nhập.");
            return;
        }

        setStatusText("Đang xử lý... Đang tạo MP3 bằng gTTS.");
        
        try {
            const response = await fetch(NODE_API_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: textToSpeak }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                setStatusText(`LỖI: ${errorData.error || response.statusText}`);
                return;
            }

            // Xử lý tệp MP3 trả về
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            
            const contentDisposition = response.headers.get('Content-Disposition');
            let filename = 'output_gtts.mp3'; 
            if (contentDisposition) {
                const filenameMatch = contentDisposition.match(/filename\*?=['"]?(.*?)['"]?($|;)/i);
                if (filenameMatch && filenameMatch.length > 1) {
                    filename = filenameMatch[1];
                }
            }

            link.href = url;
            link.setAttribute('download', filename); 
            document.body.appendChild(link);
            link.click();
            link.remove();
            
            setStatusText(`Tạo tệp MP3 thành công! Đã tải xuống ${filename}`);

        } catch (error) {
            setStatusText("LỖI MẠNG: Không thể kết nối đến Node.js API Gateway.");
        }
    };
    
    // Sub-component: Điều khiển và Nút lớn
    const ControlsSection = () => (
        <div style={{ marginTop: '30px' }}>
            <div className="controls-and-api">
                <h4 className="section-header" style={{ marginBottom: 0 }}><ControlIcon /> Điều Khiển</h4>
                <button className="btn btn-check-api" onClick={() => alert('Check API (Mô phỏng)')}>Check API</button>
            </div>
            
            {/* Input kịch bản */}
            <textarea 
                placeholder="Nhập kịch bản ngắn để tạo file MP3..." 
                rows="3" 
                value={textToSpeak}
                onChange={(e) => setTextToSpeak(e.target.value)} 
                style={{ width: '100%', margin: '15px 0', padding: '8px', backgroundColor: '#0d1117', color: '#c9d1d9', border: '1px solid #30363d' }} 
            />
            <p style={{ color: '#58a6ff', fontSize: '12px' }}>Trạng thái: {statusText || 'Sẵn sàng.'}</p>

            {/* Nút Dừng Lại và Nâng Cấp Gói */}
            <div className="control-buttons-bottom">
                <button className="btn btn-stop" onClick={() => alert('Dừng Lại (Mô phỏng)')}>
                    <StopIcon /> Dừng Lại
                </button>
                <button className="btn btn-upgrade-bottom" onClick={() => alert('Nâng cấp Gói (Mô phỏng)')}>
                    <GiftIcon /> Nâng Cấp Gói
                </button>
            </div>
        </div>
    );
    // =======================================================
    
    return (
        <div className="panel-content">
            <h4 className="section-header" style={{ marginBottom: '20px' }}>
                <CogIcon /> Cấu Hình Cơ Bản
                <span className="api-status">Đã kết nối API</span>
            </h4>
            
            <div className="left-panel-main-grid">
                <VoiceSelectionSection />
                <VoiceSettingsSection />
            </div>

            <GeneralSettingsSection />
            <ControlsSection />

            {/* Chuyển đổi Giọng Nói (Nút lớn nhất) */}
            <div style={{ marginBottom: '10px' }}>
                <button 
                    className="btn btn-convert-bottom" 
                    onClick={handleConvert} // GỌI HÀM XỬ LÝ TTS THỰC TẾ
                >
                    <RocketIcon /> Chuyển Đổi Giọng Nói
                </button>
            </div>
        </div>
    );
};

export default LeftPanel;