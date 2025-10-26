// src/components/RightPanel.jsx
import React, { useState } from 'react';
import AvatarCreator from './AvatarCreator';
// Dữ liệu giả lập
const mockResults = [
    { line: 8, text: 'Minh lắng nghe, trong lòng bỗng thấy câu chuyện buổi sáng thật ý nghĩa.', process: 'Hoàn thành' },
    { line: 9, text: 'Cậu nhận ra, không phải lúc nào cũng cần chạy theo thành tích.', process: 'Hoàn thành' },
    { line: 10, text: 'Đôi khi, một hành động nhỏ cũng để lại dấu ấn lớn trong tâm hồn.', process: 'Hoàn thành' },
    { line: 11, text: 'Ngày hôm đó, Minh quyết định sống chậm lại một chút.', process: 'Hoàn thành' },
    { line: 12, text: 'Cậu bắt đầu để ý đến những người xung quanh mình nhiều hơn.', process: 'Hoàn thành' },
    { line: 13, text: 'Mỗi khi có cơ hội, cậu sẵn sàng giúp đỡ dù việc nhỏ bé.', process: 'Đang xử lý' },
    { line: 14, text: 'Bạn bè nhận ra sự thay đổi và càng quý mến cậu hơn.', process: 'Hoàn thành' },
    { line: 15, text: 'Cậu dần học được rằng hạnh phúc không chỉ đến từ thành công.', process: 'Đang xử lý' },
    { line: 16, text: 'Mà còn đến từ việc chia sẻ, yêu thương và mang lại niềm vui cho người khác.', process: 'Đang xử lý' },
    { line: 17, text: 'Thời gian trôi đi, Minh trưởng thành cùng bài học ấy.', process: 'Đang xử lý' },
    { line: 18, text: 'Cậu không còn lo lắng quá nhiều về hơn thua.', process: 'Đang xử lý' },
    { line: 19, text: 'Vì cậu hiểu rằng giá trị thật sự của cuộc sống là lòng nhân ái.', process: 'Đang xử lý' },
];

const RightPanel = () => {
    const [activeFileType, setActiveFileType] = useState('Text File');

    const handleMerge = () => { alert('Giả lập: Đã ghép tất cả âm thanh thành một tệp!'); };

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
                            <td className={row.process === 'Hoàn thành' ? 'status-completed' : 'status-processing'} style={{ color: row.process === 'Hoàn thành' ? '#3fb950' : '#8b949e' }}>{row.process}</td>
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
                    <span style={{ color: '#f7a900' }}>⚠️</span>
                    Process: **Thread 19: Primary API key #19: ...335ba7c2ce**
                </div>
                <div className="process-bar-wrapper">
                    <div className="process-bar" style={{ width: '70%', backgroundColor: '#f7a900' }}></div> {/* Giả lập 70% */}
                </div>
                <div style={{ color: '#f7a900', fontWeight: 'bold' }}>70%</div>
            </div>
        </>
    );



    return (
        <div className="panel-content">

            {/* 1. KHU VỰC TẠO AVATAR MỚI */}
            <AvatarCreator />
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

            <ResultsTable />
        </div>
    );
};

export default RightPanel;