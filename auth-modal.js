class AuthModal extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .modal {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          z-index: 100;
          justify-content: center;
          align-items: center;
        }
        .modal-content {
          background: #1f2937;
          border-radius: 0.5rem;
          width: 100%;
          max-width: 28rem;
          overflow: hidden;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          animation: modalFadeIn 0.3s ease-out;
        }
        @keyframes modalFadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .tabs {
          display: flex;
          border-bottom: 1px solid #374151;
        }
        .tab-link {
          flex: 1;
          padding: 1rem;
          text-align: center;
          cursor: pointer;
          font-weight: 600;
          color: #9ca3af;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .tab-link:hover {
          color: #ef4444;
        }
        .tab-link.active {
          color: #ef4444;
          border-bottom-color: #ef4444;
        }
        .tab-content {
          padding: 2rem;
          display: none;
        }
        .tab-content.active {
          display: block;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          color: #d1d5db;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .form-input {
          width: 100%;
          padding: 0.75rem;
          background: #374151;
          border: 1px solid #4b5563;
          border-radius: 0.375rem;
          color: white;
          transition: border-color 0.2s;
        }
        .form-input:focus {
          outline: none;
          border-color: #ef4444;
        }
        .btn-submit {
          width: 100%;
          padding: 0.75rem;
          background: #ef4444;
          color: white;
          font-weight: 600;
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-submit:hover {
          background: #dc2626;
        }
        .form-footer {
          margin-top: 1.5rem;
          text-align: center;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        .form-footer a {
          color: #ef4444;
          text-decoration: none;
          font-weight: 500;
        }
        .form-footer a:hover {
          text-decoration: underline;
        }
        .close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          transition: color 0.2s;
        }
        .close-btn:hover {
          color: #ef4444;
        }
      </style>
      <div id="auth-modal" class="modal hidden">
        <div class="modal-content relative">
          <button class="close-btn" id="close-modal">
            <i data-feather="x"></i>
          </button>
          
          <div class="tabs">
            <button class="tab-link active" id="login-tab" onclick="openTab(event, 'login-content')">Login</button>
            <button class="tab-link" id="register-tab" onclick="openTab(event, 'register-content')">Register</button>
          </div>
          
          <div id="login-content" class="tab-content">
            <form id="login-form">
              <div class="form-group">
                <label for="login-email" class="form-label">Email</label>
                <input type="email" id="login-email" class="form-input" placeholder="your@email.com" required>
              </div>
              <div class="form-group">
                <label for="login-password" class="form-label">Password</label>
                <input type="password" id="login-password" class="form-input" placeholder="••••••••" required>
              </div>
              <button type="submit" class="btn-submit">Login</button>
              <div class="form-footer">
                Forgot password? <a href="#">Reset here</a>
              </div>
            </form>
          </div>
          
          <div id="register-content" class="tab-content hidden">
            <form id="register-form">
              <div class="form-group">
                <label for="register-username" class="form-label">Username</label>
                <input type="text" id="register-username" class="form-input" placeholder="username" required>
              </div>
              <div class="form-group">
                <label for="register-email" class="form-label">Email</label>
                <input type="email" id="register-email" class="form-input" placeholder="your@email.com" required>
              </div>
              <div class="form-group">
                <label for="register-password" class="form-label">Password</label>
                <input type="password" id="register-password" class="form-input" placeholder="••••••••" required>
              </div>
              <div class="form-group">
                <label for="register-confirm" class="form-label">Confirm Password</label>
                <input type="password" id="register-confirm" class="form-input" placeholder="••••••••" required>
              </div>
              <div class="form-group flex items-start">
                <input type="checkbox" id="terms" class="mt-1 mr-2" required>
                <label for="terms" class="text-sm text-gray-400">
                  I agree to the <a href="/terms.html" class="text-red-500">Terms</a> and <a href="/privacy.html" class="text-red-500">Privacy Policy</a>
                </label>
              </div>
              <button type="submit" class="btn-submit">Create Account</button>
            </form>
          </div>
        </div>
      </div>
    `;
    
    // Close modal when X is clicked
    this.shadowRoot.getElementById('close-modal').addEventListener('click', () => {
      this.shadowRoot.getElementById('auth-modal').classList.add('hidden');
    });
  }
}
customElements.define('auth-modal', AuthModal);