import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand-icon">A</div>
        <span className="brand-name">AYOWA</span>
      </div>

      <button className="new-chat-button">
        <span>+</span>
        Nova conversa
      </button>

      <nav className="sidebar-navigation">
        <span className="section-label">WORKSPACE</span>

        <button className="nav-item active">
          <span className="nav-icon">◫</span>
          Histórico
        </button>

        <button className="nav-item">
          <span className="nav-icon">▤</span>
          Projetos
        </button>
      </nav>

      <div className="sidebar-agents">
        <span className="section-label">SEUS AGENTES</span>

        <div className="agent-item">
          <span className="agent-indicator aya-indicator" />
          <span>Aya</span>
          <span className="agent-status">Online</span>
        </div>

        <div className="agent-item">
          <span className="agent-indicator owa-indicator" />
          <span>Owa</span>
          <span className="agent-status">Online</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="nav-item">
          <span className="nav-icon">⚙</span>
          Configurações
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
