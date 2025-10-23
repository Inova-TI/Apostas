class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(17, 24, 39, 0.9);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .logo {
          color: white;
          font-weight: bold;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo span {
          color: #ef4444;
        }
        ul {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
          align-items: center;
        }
        a {
          color: white;
          text-decoration: none;
          transition: color 0.2s;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        a:hover {
          color: #ef4444;
        }
        .active {
          color: #ef4444;
        }
        .auth-buttons {
          display: flex;
          gap: 1rem;
        }
        .btn {
          padding: 0.5rem 1rem;
          border-radius: 0.375rem;
          font-weight: 600;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-login {
          background: transparent;
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .btn-login:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .btn-register {
          background: #ef4444;
          color: white;
        }
        .btn-register:hover {
          background: #dc2626;
        }
        .user-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .balance {
          background: rgba(239, 68, 68, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 0.375rem;
          font-weight: 600;
          color: #ef4444;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 9999px;
          background: #4b5563;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .avatar:hover {
          opacity: 0.8;
        }
        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            padding: 1rem;
            gap: 1rem;
          }
          ul {
            flex-direction: column;
            gap: 1rem;
          }
          .auth-buttons {
            width: 100%;
            justify-content: center;
          }
        }
      </style>
      <nav>
        <a href="/" class="logo">
          <i data-feather="diamond"></i>
          Lucky<span>Mines</span>
        </a>
        
        <ul>
          <li><a href="/" class="active"><i data-feather="home"></i> Home</a></li>
          <li><a href="/mines.html"><i data-feather="grid"></i> Mines</a></li>
          <li><a href="/promotions.html"><i data-feather="gift"></i> Promotions</a></li>
          <li><a href="/support.html"><i data-feather="help-circle"></i> Support</a></li>
        </ul>
        
        <div class="auth-buttons">
          <button id="login-btn" class="btn btn-login guest-only">
            <i data-feather="log-in"></i> Login
          </button>
          <button id="register-btn" class="btn btn-register guest-only">
            <i data-feather="user-plus"></i> Register
          </button>
          <div class="user-menu auth-required hidden">
            <div class="balance">
              <i data-feather="dollar-sign"></i> $0.00
            </div>
            <div class="avatar">
              <i data-feather="user"></i>
            </div>
          </div>
        </div>
      </nav>
    `;
  }
}
customElements.define('custom-navbar', CustomNavbar);