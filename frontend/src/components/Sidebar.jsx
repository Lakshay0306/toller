import React from 'react';
import { Layout, Users, Settings, Plus } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="flex justify-between items-center mb-4">
        <span style={{ fontWeight: '600', fontSize: '14px', color: '#9fadbc' }}>Workspaces</span>
        <Plus size={16} cursor="pointer" />
      </div>
      <div className="flex items-center gap-3 p-2 rounded cursor-pointer" style={{ background: 'var(--glass)' }}>
        <div style={{ width: '24px', height: '24px', background: 'linear-gradient(to bottom right, #4b5563, #1f2937)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>S</div>
        <span style={{ fontSize: '14px', fontWeight: '500' }}>Scaler Team</span>
      </div>
      <div className="flex flex-col gap-1 mt-4">
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/10 cursor-pointer">
          <Layout size={18} />
          <span style={{ fontSize: '14px' }}>Boards</span>
        </div>
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/10 cursor-pointer">
          <Users size={18} />
          <span style={{ fontSize: '14px' }}>Members</span>
        </div>
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/10 cursor-pointer">
          <Settings size={18} />
          <span style={{ fontSize: '14px' }}>Settings</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
