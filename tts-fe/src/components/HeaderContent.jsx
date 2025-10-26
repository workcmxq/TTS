// src/components/HeaderContent.jsx
import React from 'react';

// Dữ liệu giả lập
const mockActivityLog = `Thread 19: Successfully generated audio with API key: 19
API response status: 200
Thread 20: Successfully generated audio with API key: 20
Hoàn thành: đã chuyển đổi 20/20 văn bản thành âm thanh
Bắt đầu báo cáo 1175 ký tự đã sử dụng
Generation completed successfully: total=20, completed=20, failed=0`;

// Giả lập icon
const CopyIcon = () => <span className="copy-icon">📋</span>;

const HeaderContent = () => {
    // Component Cards (được lấy từ ElevenLabsCloneTool)
    const HeaderCards = () => (
        <div className="header-cards-container">
            {/* 1. Account Info Card */}
            <div className="info-card account-info-card">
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

    return (
        <div className="header-container">
            <HeaderCards />
            
            {/* Quản lý API Key (Được giữ lại) */}
            <div className="form-group flex-row" style={{ marginTop: '20px', paddingBottom: '20px', borderBottom: '1px solid #30363d' }}>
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
        </div>
    );
};

export default HeaderContent;