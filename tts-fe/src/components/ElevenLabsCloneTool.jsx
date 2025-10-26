// src/components/ElevenLabsCloneTool.jsx
import React, { useState } from 'react';

// Dữ liệu giả lập (GIỮ NGUYÊN)
const sidebarItems = [
  'Tạo âm thanh từ file văn bản',
  'Tạo âm thanh từ phụ đề',
  'Tạo âm thanh trực tiếp từ văn bản'
];

const mockVoices = [
    { id: 'brain', name: 'Brian (nPczCjZlZd...)' },
    { id: 'voice-2', name: 'Giọng Nữ Việt Nam' },
    { id: 'voice-3', name: 'Giọng Nam Trầm' },
];

const mockResults = [
    { line: 8, text: 'Minh lắng nghe, trong lòng bỗng thấy câu chuyện buổi sáng thật ý nghĩa.', process: 'Hoàn thành' },
    // ... (Thêm các dòng mockResults khác) ...
];

const mockActivityLog = `Thread 19: Successfully generated audio with API key: 19
API response status: 200
Thread 20: Successfully generated audio with API key: 20
Hoàn thành: đã chuyển đổi 20/20 văn bản thành âm thanh
Bắt đầu báo cáo 1175 ký tự đã sử dụng
Generation completed successfully: total=20, completed=20, failed=0`;

// Giả lập icon (GIỮ NGUYÊN)
const CopyIcon = () => <span className="copy-icon">📋</span>;
const CogIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/></svg>; // Icon bánh răng
// ... (Các định nghĩa Icon khác: MicIcon, SettingIcon, RocketIcon, GiftIcon)
const MicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3.5 6.5A.5.5 0 0 1 4 7v1a4 4 0 0 0 8 0V7a.5.5 0 0 1 1 0v1a5 5 0 0 1-4.5 4.975V15h3a.5.5 0 0 1 0 1h-7a.5.5 0 0 1 0-1h3v-2.025A5 5 0 0 1 3 8V7a.5.5 0 0 1 .5-.5"/></svg>;
const SettingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M12.936 8.356a.555.555 0 0 0-.417-.54l-1.926-.35c-.171-.03-.314-.14-.408-.311L8.91 3.593a.525.525 0 0 0-.916 0L6.825 5.155c-.094.17-.237.28-.408.311l-1.926.35c-.198.036-.299.274-.187.437l1.378 1.902c.08.11.127.247.127.382 0 .135-.047.272-.127.382l-1.378 1.902c-.112.163-.01.401.187.437l1.926.35c.171.03.314.14.408.311L7.994 13.407c.094.17.237.28.408.311l1.926.35c.198.036.299-.274.187-.437l-1.378-1.902c-.08-.11-.127-.247-.127-.382 0-.135.047-.272.127-.382z"/></svg>;
const RocketIcon = () => <span style={{ marginRight: '5px' }}>🚀</span>;
const GiftIcon = () => <span style={{ marginRight: '5px' }}>🎁</span>;


const ElevenLabsCloneTool = () => {
    const [activeTab, setActiveTab] = useState(sidebarItems[0]);
    const [inputFile, setInputFile] = useState('');
    const [activeFileType, setActiveFileType] = useState('Text File');

    const handleFileUpload = () => { setInputFile('D:/TTS/input_text.txt'); };
    const handleConvert = () => { alert('Giả lập: Bắt đầu chuyển đổi giọng nói...'); };
    const handleMerge = () => { alert('Giả lập: Đã ghép tất cả âm thanh thành một tệp!'); };

    // 1. COMPONENT SIDEBAR
    const Sidebar = () => (
        <div className="sidebar">
            <h3 style={{ padding: '0 20px', color: '#58a6ff' }}>Tool ElevenLabs Clone</h3>
            {sidebarItems.map(item => (
                <div
                    key={item}
                    className={`sidebar-item ${activeTab === item ? 'active' : ''}`}
                    onClick={() => setActiveTab(item)}
                >
                    {item}
                </div>
            ))}
        </div>
    );
    
    // 2. COMPONENT HEADER CARDS
    const HeaderCards = () => (
        <div className="header-cards-container">
            {/* 1. Account Info Card */}
            <div className="info-card account-info-card">
                {/* ... Nội dung Card giữ nguyên ... */}
                <div className="account-info-item">
                    <span className="info-label">TÊN TÀI KHOẢN:</span>
                    <span className="info-value">admin_richtools <CopyIcon /></span>
                </div>
                <div className="account-info-item">
                    <span className="info-label">MÃ KÍCH HOẠT:</span>
                    <span className="info-value">R.1.II.AS-0d6e42...d28d02de <CopyIcon /></span>
                </div>
                <div className="account-info-item">
                    <span className="info-label">SỐ KÝ TỰ CÒN LẠI:</span>
                    <span className="info-value red-text">10000</span>
                </div>
                <div className="account-info-item">
                    <span className="info-label">THỜI GIAN SỬ DỤNG:</span>
                    <span className="info-value">0 ngày, 11 giờ</span>
                </div>
            </div>

            {/* 2. Contact Card */}
            <div className="info-card contact-card">
                <h4>LIÊN HỆ MUA TOOL</h4>
                <img src="https://via.placeholder.com/120x120?text=QR+Code" alt="QR Code" />
                <p style={{ fontSize: '12px', marginTop: '15px', lineHeight: '1.2' }}>
                    ZALO (Huy Rich Tools): 0355.218.373<br/>
                    FACEBOOK: HUY LƯƠNG
                </p>
            </div>

            {/* 3. Activity Log Card */}
            <div className="info-card activity-card">
                <h4>DỮ LIỆU HOẠT ĐỘNG</h4>
                <div className="activity-log">
                    {/* ... Nội dung Log giữ nguyên ... */}
                    <p style={{ margin: 0, padding: 0 }} className={'log-success'}>Thread 19: Successfully generated audio with API key: 19</p>
                    <p style={{ margin: 0, padding: 0 }} className={'log-success'}>API response status: 200</p>
                    <p style={{ margin: 0, padding: 0 }} className={'log-success'}>Thread 20: Successfully generated audio with API key: 20</p>
                    <p style={{ margin: 0, padding: 0 }} className={'log-note'}>Hoàn thành: đã chuyển đổi 20/20 văn bản thành âm thanh</p>
                    <p style={{ margin: 0, padding: 0 }} className={'log-note'}>Bắt đầu báo cáo 1175 ký tự đã sử dụng</p>
                    <p style={{ margin: 0, padding: 0 }} className={'log-success'}>Generation completed successfully: total=20, completed=20, failed=0</p>
                </div>
            </div>
        </div>
    );
    
    // 3. COMPONENT Cấu hình Cơ bản
    const BasicConfig = () => (
        <div className="config-column">
            <h4 className="setting-section-title"><CogIcon /> Cấu Hình Cơ Bản</h4>
            <div className="voice-config">
                {/* ... Nội dung Cấu hình Cơ bản giữ nguyên ... */}
                <div className="form-group">
                    <label>Voice ID: chọn trên Elevenlabs</label>
                    <div className="voice-input-group">
                        <input type="text" defaultValue="excds4512HNsmjmdj25d" />
                        <button className="btn btn-primary" style={{ backgroundColor: '#238636', minWidth: '60px' }}>Xem</button>
                    </div>
                </div>
                <div className="form-group">
                    <label></label>
                    <div className="voice-input-group">
                        <input type="text" readOnly style={{ border: 'none', background: 'transparent' }} />
                        <button className="btn btn-secondary" style={{ backgroundColor: '#58a6ff', color: 'white', minWidth: '60px' }}>Sử Dụng</button>
                    </div>
                </div>
                <div className="form-group">
                    <label>Giọng Nói</label>
                    <select style={{ flexGrow: 1 }}>
                        {mockVoices.map(voice => (
                            <option key={voice.id} value={voice.id}>{voice.name}</option>
                        ))}
                    </select>
                </div>
                <p className="voice-info">Middle-aged man with a resonant and comforting tone. Great for narrations and advertisements.</p>
                <div className="form-group">
                    <label>Ngôn Ngữ Giọng Nói</label>
                    <select style={{ flexGrow: 1 }}>
                        <option>Tiếng Việt</option>
                        <option>English</option>
                    </select>
                </div>
            </div>
        </div>
    );

    // 4. COMPONENT Cài đặt Giọng
    const VoiceSettings = () => (
        <div className="config-column">
            <h4 className="setting-section-title"><MicIcon /> Cài đặt giọng</h4>
            {/* ... Nội dung Cài đặt Giọng giữ nguyên ... */}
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
            
            {/* Mục Cài đặt lưu file */}
            <h4 className="setting-section-title"><SettingIcon /> Cài Đặt</h4>
            <div className="file-input-wrapper">
                <input type="text" defaultValue="C:/Users/Admin/Desktop/output" />
                <button className="btn btn-secondary" style={{ backgroundColor: '#0d6efd', color: 'white' }}>Chọn Nơi Lưu</button>
            </div>
            
            {/* Mục Điều khiển và Nút Check API */}
            <h4 className="setting-section-title" style={{ marginTop: '20px' }}>Điều Khiển</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '5px' }}>
                    <span style={{ color: '#58a6ff' }}>f</span>
                    <span style={{ color: '#fa7970' }}>▶</span>
                    <span style={{ color: '#f7a900' }}>★</span>
                </div>
                <button className="btn btn-secondary" style={{ backgroundColor: '#238636', color: 'white', fontWeight: 'normal' }}>Check API</button>
            </div>
        </div>
    );

    // 5. COMPONENT Bảng kết quả
    const ResultsTable = () => (
        <>
            <h4 style={{ marginTop: '30px' }}>Nội dung văn bản/phụ đề (Mô phỏng)</h4>
            <table className="results-table">
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Text</th>
                        <th>Process</th>
                    </tr>
                </thead>
                <tbody>
                    {mockResults.map(row => (
                        <tr key={row.line}>
                            <td>{row.line}</td>
                            <td>{row.text}</td>
                            <td className="status-completed">{row.process}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            {/* Khu vực Ghép file và Process Bar */}
            <div className="merge-area">
                <button className="btn merge-btn-large" onClick={handleMerge}>
                    <span style={{ fontSize: '20px' }}>🗃️</span> Ghép Tất Cả Các Tệp Âm Thanh Thành 1 Tệp Âm Thanh
                </button>
                <div className="process-info">
                    <span style={{ color: '#3fb950' }}>✅</span>
                    Process: **Thread 20: Hoàn thành 20.mp3** (API#20: ...5863a5de21)
                </div>
                <div className="process-bar-wrapper">
                    <div className="process-bar"></div>
                </div>
                <div style={{ color: '#3fb950', fontWeight: 'bold' }}>100%</div>
            </div>
        </>
    );

    // 6. COMPONENT NỘI DUNG CHÍNH (Đã sửa lỗi scope)
    const MainToolContent = () => (
        <div className="main-content">
            
            <HeaderCards /> 

            {/* Quản lý API Key */}
            <div className="form-group flex-row" style={{ marginBottom: '30px', borderBottom: '1px solid #30363d', paddingBottom: '20px' }}>
                <div className="flex-item">
                    <label>ElevenLabs API Key</label>
                    <div className="file-input-wrapper">
                        <input type="text" placeholder="Nhập API Key hoặc chọn file API..." />
                        <button className="btn btn-secondary" style={{ backgroundColor: '#58a6ff', color: 'white' }}>Thêm File API</button>
                    </div>
                </div>
                <div style={{ alignSelf: 'flex-end', display: 'flex', gap: '10px' }}>
                    <button className="btn btn-primary" style={{ backgroundColor: '#0d6efd', fontWeight: 'normal' }}>Kiểm tra kết nối</button>
                    <button className="btn btn-outline" style={{ fontWeight: 'normal', border: '1px solid #238636', color: '#238636' }}>Check API (Kiểm tra ký tự)</button>
                </div>
            </div>
            
            {/* Khu vực Tabs/Loại File */}
            <div className="file-type-tabs">
                <button className={`tab-btn ${activeFileType === 'Văn Bản' ? 'active' : ''}`} onClick={() => setActiveFileType('Văn Bản')}>Văn Bản</button>
                <button className={`tab-btn ${activeFileType === 'Text File' ? 'active' : ''}`} onClick={() => setActiveFileType('Text File')}>Text File (*.txt)</button>
                <button className={`tab-btn ${activeFileType === 'Tệp Phụ Đề' ? 'active' : ''}`} onClick={() => setActiveFileType('Tệp Phụ Đề')}>Tệp Phụ Đề (*.srt)</button>
                <button className="btn btn-secondary" style={{ backgroundColor: '#238636' }}>Kích Hoạt</button>
                <button className="btn btn-secondary" style={{ backgroundColor: '#0d6efd' }}>Mở Thư Mục</button>
                <button className="btn btn-secondary" style={{ backgroundColor: '#58a6ff' }}>Zalo</button>
            </div>
            <p style={{ fontSize: '12px', color: '#8b949e', marginBottom: '15px' }}>Giới hạn 300 đoạn, mỗi đoạn là 1 dòng trong text file (*.txt)</p>

            {/* Cấu hình Cơ bản và Cài đặt Giọng */}
            <div className="config-layout">
                <BasicConfig />
                <VoiceSettings />
            </div>

            {/* Bảng Kết quả và Khu vực Ghép file */}
            <ResultsTable />

            {/* Khu vực Điều khiển */}
            <div className="control-area">
                <div style={{ display: 'flex', gap: '20px' }}>
                    <button className="btn btn-primary btn-convert" onClick={handleConvert}>
                        <RocketIcon /> Chuyển Đổi Giọng Nói
                    </button>
                </div>
                <button className="btn btn-upgrade" onClick={() => alert('Giả lập: Nâng cấp Gói')}>
                    <GiftIcon /> Nâng Cấp Gói
                </button>
            </div>
        </div>
    );

    return (
        <>
            <Sidebar />
            <MainToolContent />
        </>
    );
};

export default ElevenLabsCloneTool;