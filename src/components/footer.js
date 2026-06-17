export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return `
    <div class="container">
      <div class="footer-grid">
        <!-- Brand Info -->
        <div class="footer-brand">
          <div class="nav-logo" style="margin-bottom: var(--space-4);">
             <img src="/public/favicon.png" alt="NayePankh Logo" onerror="this.src='https://ui-avatars.com/api/?name=NP&background=E85D2A&color=fff&rounded=true'" style="width: 40px; height: 40px;"/>
             <span>NayePankh Foundation</span>
          </div>
          <p>A UP Government registered NGO (80G & 12A certified) dedicated to uplifting the underprivileged through food, education, hygiene, and clothing drives.</p>
          
          <div class="footer-social">
            <a href="https://www.instagram.com/nayepankhfoundation" target="_blank" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.linkedin.com/company/nayepankh" target="_blank" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://www.youtube.com/@nayepankhfoundation" target="_blank" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
            <a href="https://www.facebook.com/nayepankhfoundation" target="_blank" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://twitter.com/nayepankh" target="_blank" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="footer-heading">Quick Links</h4>
          <ul class="footer-links">
            <li><a href="#/" class="footer-link">Home</a></li>
            <li><a href="#/about" class="footer-link">About Us</a></li>
            <li><a href="#/gallery" class="footer-link">Gallery</a></li>
            <li><a href="#/blog" class="footer-link">Blog & Updates</a></li>
            <li><a href="#/contact" class="footer-link">Contact Us</a></li>
          </ul>
        </div>

        <!-- Our Programs -->
        <div>
          <h4 class="footer-heading">Our Programs</h4>
          <ul class="footer-links">
            <li><a href="#/programs" class="footer-link">Food Distribution</a></li>
            <li><a href="#/programs" class="footer-link">Education Drives</a></li>
            <li><a href="#/programs" class="footer-link">Menstrual Hygiene</a></li>
            <li><a href="#/programs" class="footer-link">Clothes Donation</a></li>
            <li><a href="#/donate" class="footer-link">Make a Donation</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="footer-heading">Join Our Newsletter</h4>
          <p style="font-size: var(--text-sm); margin-bottom: var(--space-2);">Subscribe to get updates on our campaigns and impact stories.</p>
          <div class="footer-newsletter">
            <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Thank you for subscribing!'); this.reset();">
              <input type="email" placeholder="Your email address" required aria-label="Email for newsletter" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footer-bottom">
        <p>&copy; ${currentYear} NayePankh Foundation. All rights reserved.</p>
        <p>Made with ❤️ for a better tomorrow.</p>
        <div class="footer-bottom-links">
          <a href="#/">Privacy Policy</a>
          <a href="#/">Terms & Conditions</a>
          <a href="#/">Refund Policy</a>
        </div>
      </div>
    </div>
  `;
}
