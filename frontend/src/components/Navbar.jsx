import React from 'react';
import { Layout, Search, Grid, Bell, HelpCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="flex items-center gap-4">
        <Grid size={18} cursor="pointer" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '18px' }}>
          <Layout size={20} />
          TrelloClone
        </div>
        <button className="btn" style={{ background: 'var(--glass)', color: 'white' }}>Workspaces</button>
        <button className="btn" style={{ background: 'var(--glass)', color: 'white' }}>Recent</button>
        <button className="btn" style={{ background: 'var(--primary)', color: 'white' }}>Create</button>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center" style={{ background: 'var(--glass)', padding: '4px 8px', borderRadius: '4px' }}>
          <Search size={16} />
          <input 
            type="text" 
            placeholder="Search" 
            style={{ background: 'transparent', border: 'none', color: 'white', marginLeft: '8px', outline: 'none' }}
          />
        </div>
        <Bell size={18} cursor="pointer" />
        <HelpCircle size={18} cursor="pointer" />
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#ff7875', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600' }}>VG</div>
      </div>
    </nav>
  );
};

export default Navbar;
