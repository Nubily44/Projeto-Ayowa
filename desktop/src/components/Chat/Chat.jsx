
import "./Chat.css";

function Chat() {
  return (
    <main className="chat-container">
      <header className="chat-header">
        <div>
          <span className="chat-breadcrumb">WORKSPACE</span>
          <h2>Nova conversa</h2>
        </div>

        <div className="system-status">
          <span className="status-dot" />
          Sistema online
        </div>
      </header>

      <section className="chat-welcome">
        <div className="welcome-icon">✦</div>

        <h1>Como posso ajudar?</h1>

        <p>
          Sua estação de trabalho inteligente.
          <br />
          Escolha um agente e comece uma conversa.
        </p>

        <div className="welcome-agents">
          <span className="welcome-agent aya-tag">Aya</span>
          <span className="welcome-agent owa-tag">Owa</span>
        </div>
      </section>

      <footer className="chat-input-area">
        <div className="chat-input-box">
          <textarea
            placeholder="Escreva sua mensagem..."
            rows="1"
          />

          <div className="chat-input-actions">
            <button className="attach-button" type="button">
              +
            </button>

            <div className="input-right-actions">
              <span>Selecionar agente</span>

              <button className="send-button" type="button">
                ↑
              </button>
            </div>
          </div>
        </div>

        <p className="input-disclaimer">
          A Ayowa pode cometer erros. Verifique informações importantes.
        </p>
      </footer>
    </main>
  );
}

export default Chat;
