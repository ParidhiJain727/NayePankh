import { initFormValidation } from '../utils/form-validation.js';

export function ContactPage() {
  return `
    <header class="page-header">
      <div class="container reveal">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Reach out for donations, volunteering, or collaborations.</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        
        <!-- Tabs -->
        <div class="flex-center reveal delay-100">
          <div class="tabs">
            <button class="tab-btn active" data-target="contact-form">Send a Message</button>
            <button class="tab-btn" data-target="volunteer-form">Join as Volunteer</button>
          </div>
        </div>

        <div class="grid grid-2" style="gap: var(--space-12);">
          
          <!-- Forms Area -->
          <div class="reveal-left delay-200">
            
            <!-- Contact Form -->
            <div id="contact-form" class="tab-content active">
              <h2 style="margin-bottom: var(--space-6);">Get in Touch</h2>
              <form id="contactForm" novalidate>
                <div class="form-group">
                  <label class="form-label" for="c_name">Full Name *</label>
                  <input type="text" id="c_name" class="form-input" placeholder="John Doe" required />
                  <div class="form-error"></div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="c_email">Email Address *</label>
                  <input type="email" id="c_email" class="form-input" placeholder="john@example.com" required />
                  <div class="form-error"></div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="c_subject">Subject</label>
                  <input type="text" id="c_subject" class="form-input" placeholder="How can we help?" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="c_message">Message *</label>
                  <textarea id="c_message" class="form-textarea" placeholder="Your message here..." required></textarea>
                  <div class="form-error"></div>
                </div>
                <button type="submit" class="btn btn-primary w-100">Send Message</button>
              </form>
            </div>

            <!-- Volunteer Form -->
            <div id="volunteer-form" class="tab-content">
              <h2 style="margin-bottom: var(--space-6);">Volunteer Registration</h2>
              <form id="volunteerForm" novalidate>
                <div class="grid grid-2" style="gap: var(--space-4);">
                  <div class="form-group">
                    <label class="form-label" for="v_fname">First Name *</label>
                    <input type="text" id="v_fname" class="form-input" required />
                    <div class="form-error"></div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="v_lname">Last Name *</label>
                    <input type="text" id="v_lname" class="form-input" required />
                    <div class="form-error"></div>
                  </div>
                </div>
                <div class="grid grid-2" style="gap: var(--space-4);">
                  <div class="form-group">
                    <label class="form-label" for="v_email">Email *</label>
                    <input type="email" id="v_email" class="form-input" required />
                    <div class="form-error"></div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="v_phone">Phone Number *</label>
                    <input type="tel" id="v_phone" class="form-input" required />
                    <div class="form-error"></div>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="v_city">City/Location *</label>
                  <input type="text" id="v_city" class="form-input" required />
                  <div class="form-error"></div>
                </div>
                <div class="form-group">
                  <label class="form-label" for="v_interest">Area of Interest</label>
                  <select id="v_interest" class="form-input">
                    <option value="teaching">Teaching / Education</option>
                    <option value="distribution">Food/Clothes Distribution</option>
                    <option value="social_media">Social Media / Marketing</option>
                    <option value="fundraising">Fundraising</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <button type="submit" class="btn btn-primary w-100">Submit Application</button>
              </form>
            </div>

          </div>

          <!-- Contact Info & Map -->
          <div class="reveal-right delay-300">
            <div class="card" style="margin-bottom: var(--space-6);">
              <h3 style="margin-bottom: var(--space-4);">Contact Information</h3>
              
              <div style="display: flex; gap: var(--space-4); margin-bottom: var(--space-4);">
                <div style="color: var(--color-primary); font-size: 24px;">📧</div>
                <div>
                  <h4 style="font-size: var(--text-sm); color: var(--color-text-muted);">Email</h4>
                  <a href="mailto:info@nayepankh.com" style="font-weight: 500;">info@nayepankh.com</a>
                </div>
              </div>
              
              <div style="display: flex; gap: var(--space-4); margin-bottom: var(--space-4);">
                <div style="color: var(--color-primary); font-size: 24px;">📞</div>
                <div>
                  <h4 style="font-size: var(--text-sm); color: var(--color-text-muted);">Phone</h4>
                  <a href="tel:+918318500748" style="font-weight: 500;">+91 8318500748</a>
                </div>
              </div>
              
              <div style="display: flex; gap: var(--space-4);">
                <div style="color: var(--color-primary); font-size: 24px;">📍</div>
                <div>
                  <h4 style="font-size: var(--text-sm); color: var(--color-text-muted);">Office Address</h4>
                  <p style="font-weight: 500;">NayePankh Foundation<br>123, Social Service Road,<br>Lucknow, UP 226001, India</p>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--color-border); height: 250px;">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d113911.33230495475!2d80.85966551174992!3d26.84859648937984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd991f32b16b%3A0x93ccba8909978be7!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style="border:0; filter: grayscale(1) invert(0.9);" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  `;
}

ContactPage.afterRender = () => {
  // Init forms validation
  initFormValidation('contactForm');
  initFormValidation('volunteerForm');

  // Tab switching logic
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active classes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked button and target content
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });
};
