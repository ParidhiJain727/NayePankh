export function DonatePage() {
  return `
    <header class="page-header">
      <div class="container reveal">
        <h1>Make a Donation</h1>
        <p>Your contribution helps us provide food, education, and healthcare to those who need it most.</p>
        <div class="section-badge" style="margin-top: var(--space-4);">All donations are 80G Tax Exempted</div>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="grid grid-2" style="gap: var(--space-12);">
          
          <!-- Donation Details -->
          <div class="reveal-left">
            <h2 style="margin-bottom: var(--space-6);">Every Rupee Counts</h2>
            
            <div class="donate-progress">
              <div class="flex-between" style="margin-bottom: var(--space-2);">
                <span style="font-weight: 600; color: var(--color-primary);">Current Campaign: Winter Drive</span>
                <span style="font-size: var(--text-sm); color: var(--color-text-muted);">Goal: ₹5,00,000</span>
              </div>
              <div class="progress-bar-track">
                <div class="progress-bar-fill" style="width: 65%;"></div>
              </div>
              <p style="font-size: var(--text-sm); text-align: right; color: var(--color-text-secondary);">₹3,25,000 Raised</p>
            </div>

            <h3 style="margin-bottom: var(--space-4);">See your impact:</h3>
            <div class="donate-impact">
              <div class="impact-card">
                <div class="impact-card-emoji">🥘</div>
                <div>
                  <h4>₹500</h4>
                  <p>Feeds 10 people</p>
                </div>
              </div>
              <div class="impact-card">
                <div class="impact-card-emoji">📚</div>
                <div>
                  <h4>₹1000</h4>
                  <p>Educates 1 child for a month</p>
                </div>
              </div>
              <div class="impact-card">
                <div class="impact-card-emoji">🩸</div>
                <div>
                  <h4>₹2500</h4>
                  <p>Hygiene kits for 50 girls</p>
                </div>
              </div>
              <div class="impact-card">
                <div class="impact-card-emoji">👕</div>
                <div>
                  <h4>₹5000</h4>
                  <p>Winter blankets for 20 families</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Payment Section -->
          <div class="reveal-right">
            <div class="card">
              <h3 style="text-align: center; margin-bottom: var(--space-6);">Scan to Pay</h3>
              
              <div style="background: white; padding: var(--space-4); border-radius: var(--radius-md); text-align: center; margin-bottom: var(--space-6);">
                <!-- Placeholder for actual QR code -->
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=nayepankh@icici&pn=NayePankhFoundation&cu=INR" alt="UPI QR Code" style="margin: 0 auto; width: 200px; height: 200px;" />
                <p style="color: var(--color-text-inverse); font-weight: 600; margin-top: var(--space-2);">UPI ID: nayepankh@icici</p>
              </div>

              <div class="text-center" style="margin-bottom: var(--space-6);">
                <span style="color: var(--color-text-muted);">— OR —</span>
              </div>

              <h4 style="margin-bottom: var(--space-3);">Bank Transfer Details</h4>
              <div style="background: var(--color-bg-tertiary); padding: var(--space-4); border-radius: var(--radius-sm); font-size: var(--text-sm);">
                <div class="flex-between" style="margin-bottom: var(--space-2);">
                  <span style="color: var(--color-text-muted);">Account Name:</span>
                  <strong>NayePankh Foundation</strong>
                </div>
                <div class="flex-between" style="margin-bottom: var(--space-2);">
                  <span style="color: var(--color-text-muted);">Account No:</span>
                  <strong>12345678901234</strong>
                </div>
                <div class="flex-between" style="margin-bottom: var(--space-2);">
                  <span style="color: var(--color-text-muted);">IFSC Code:</span>
                  <strong>ICIC0001234</strong>
                </div>
                <div class="flex-between">
                  <span style="color: var(--color-text-muted);">Bank:</span>
                  <strong>ICICI Bank</strong>
                </div>
              </div>
              
              <div style="margin-top: var(--space-6); text-align: center;">
                <button class="btn btn-primary w-100" onclick="alert('Payment Gateway Integration coming soon. Please use QR code or Bank Transfer for now.')">Pay via Credit/Debit Card</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `;
}
