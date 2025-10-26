// src/App.jsx
import React from 'react';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import HeaderContent from './components/HeaderContent';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import './index.css';

function App() {
  return (
    <div className="tool-container">
      {/* 1. HEADER (Phần trên, cố định) */}
      <HeaderContent />

      {/* 2. CONTENT (Phần dưới, chia đôi và có thể resize) */}
      <div className="resizable-content">
        <PanelGroup direction="horizontal">
          
          {/* PANEL TRÁI: Cấu hình */}
          <Panel defaultSize={50} minSize={30}>
            <LeftPanel />
          </Panel>
          
          {/* THANH CHỈNH KÍCH THƯỚC */}
          <PanelResizeHandle className="react-resizable-panel-splitter" />
          
          {/* PANEL PHẢI: Bảng kết quả */}
          <Panel defaultSize={50} minSize={30}>
            <RightPanel />
          </Panel>
          
        </PanelGroup>
      </div>
    </div>
  );
}

export default App;