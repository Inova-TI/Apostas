class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: rgba(17, 24, 39, 0.9);
          color: white;
          padding: 2rem;
          text-align: center;
          margin-top: auto;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          text-align: left;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          justify-content: center;
        }
        .footer-logo span {
          color: #ef4444;
        }
        .footer-links h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #ef4444;
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: #9ca3af;
          text-decoration: none;
          transition: color 0.2s;
          font-size: 0.875rem;
        }
        .footer-links a:hover {
          color: #ef4444;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 1rem;
        }
        .social-links a {
          color: white;
          background: rgba(255, 255, 255, 0.1);
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .social-links a:hover {
          background: #ef4444;
          transform: translateY(-2px);
        }
        .copyright {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.75rem;
          color: #9ca3af;
        }
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-links {
            margin-bottom: 1.5rem;
          }
        }
      </style>
      <footer>
        <div class="footer-content">
          <div>
            <div class="footer-logo">
              <i data-feather="diamond"></i>
              Lucky<span>Mines</span>
            </div>
            <p class="text-sm text-gray-400">The most exciting minesweeper betting platform.</p>
            <div class="social-links">
              <a href="#"><i data-feather="facebook"></i></a>
              <a href="#"><i data-feather="twitter"></i></a>
              <a href="#"><i data-feather="instagram"></i></a>
              <a href="#"><i data-feather="youtube"></i></a>
            </div>
          </div>
          
          <div class="footer-links">
            <h3>Games</h3>
            <ul>
              <li><a href="/mines.html">Mines</a></li>
              <li><a href="#">Coming Soon</a></li>
              <li><a href="#">Coming Soon</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h3>Company</h3>
            <ul>
              <li><a href="/about.html">About Us</a></li>
              <li><a href="/contact.html">Contact</a></li>
              <li><a href="/terms.html">Terms</a></li>
              <li><a href="/privacy.html">Privacy</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h3>Support</h3>
            <ul>
              <li><a href="/faq.html">FAQ</a></li>
              <li><a href="/responsible-gaming.html">Responsible Gaming</a></li>
              <li><a href="/payment-methods.html">Payment Methods</a></li>
            </ul>
          </div>
        </div>
        
        <div class="copyright">
          &copy; ${new Date().getFullYear()} LuckyMines Casino. All rights reserved. 18+
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);