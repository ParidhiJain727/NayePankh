import { team } from '../data/team.js';

export function AboutPage() {
  return `
    <!-- Page Header -->
    <header class="page-header">
      <div class="container reveal">
        <h1>About NayePankh</h1>
        <p>A youth-led movement to bring hope, dignity, and opportunities to the underprivileged.</p>
      </div>
    </header>

    <!-- Story & Mission -->
    <section class="section">
      <div class="container">
        <div class="grid grid-2" style="align-items: center; gap: var(--space-12);">
          <div class="reveal-left">
            <h2 style="margin-bottom: var(--space-4);">Our Story</h2>
            <p style="margin-bottom: var(--space-4);">NayePankh Foundation started as a small initiative by college students who wanted to make a difference. Seeing people sleep hungry on the streets, we started pooling our pocket money to distribute food packets.</p>
            <p style="margin-bottom: var(--space-4);">Today, we are one of the fastest-growing youth-led NGOs in India, officially registered under the UP Government (80G & 12A certified). We have expanded our operations to multiple cities, tackling hunger, education, and hygiene.</p>
            <p>Our philosophy is simple: we believe that youth has the power to change the world, and no contribution is too small.</p>
          </div>
          <div class="reveal-right" style="position: relative;">
            <div style="position: absolute; inset: -20px; background: var(--color-primary-surface); border-radius: var(--radius-lg); transform: rotate(3deg);"></div>
            <img src="/images/volunteer_team.png" alt="Our Team" style="border-radius: var(--radius-md); position: relative; z-index: 1; box-shadow: var(--shadow-xl);" />
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="section" style="background: var(--color-bg-secondary);">
      <div class="container">
        <div class="section-header reveal">
          <h2>Our Journey</h2>
        </div>
        
        <div style="max-width: 800px; margin: 0 auto;">
          <div class="timeline">
            <div class="timeline-item reveal">
              <div class="timeline-year">2020</div>
              <h3>The Beginning</h3>
              <p>Started during the pandemic as a small group of 5 students distributing food packets to daily wage workers.</p>
            </div>
            <div class="timeline-item reveal">
              <div class="timeline-year">2021</div>
              <h3>Official Registration</h3>
              <p>Registered as an NGO under the UP Government. Started regular education drives in 3 slums.</p>
            </div>
            <div class="timeline-item reveal">
              <div class="timeline-year">2022</div>
              <h3>1 Lakh Milestone</h3>
              <p>Crossed the milestone of impacting 100,000 lives. Received 80G and 12A certification.</p>
            </div>
            <div class="timeline-item reveal">
              <div class="timeline-year">2023 - Present</div>
              <h3>National Expansion</h3>
              <p>Active volunteers across 50+ cities in India, launching massive menstrual hygiene awareness campaigns.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <h2>Our Core Team</h2>
          <p>Meet the passionate individuals driving the NayePankh mission forward.</p>
        </div>
        
        <div class="grid grid-4">
          ${team.map((member, i) => `
            <div class="card reveal delay-${i * 100}" style="text-align: center; padding: var(--space-6) var(--space-4);">
              <img src="${member.image}" alt="${member.name}" style="width: 120px; height: 120px; border-radius: var(--radius-full); margin: 0 auto var(--space-4); border: 3px solid var(--color-primary-surface);" />
              <h3 style="font-size: var(--text-lg); margin-bottom: var(--space-1);">${member.name}</h3>
              <p style="color: var(--color-primary); font-size: var(--text-sm); font-weight: 500; margin-bottom: var(--space-3);">${member.role}</p>
              <p style="font-size: var(--text-sm);">${member.bio}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Certificates -->
    <section class="section" style="background: var(--color-bg-secondary);">
      <div class="container text-center reveal">
        <h2 style="margin-bottom: var(--space-8);">Our Certifications</h2>
        <div class="flex-center" style="gap: var(--space-8); flex-wrap: wrap;">
          <div class="card" style="padding: var(--space-4); width: 200px;">
            <div style="font-size: 40px; margin-bottom: var(--space-2);">📜</div>
            <h4>80G Certified</h4>
            <p style="font-size: var(--text-xs); margin-top: var(--space-1);">Tax exemption on donations</p>
          </div>
          <div class="card" style="padding: var(--space-4); width: 200px;">
            <div style="font-size: 40px; margin-bottom: var(--space-2);">🏛️</div>
            <h4>12A Certified</h4>
            <p style="font-size: var(--text-xs); margin-top: var(--space-1);">Income Tax exemption</p>
          </div>
          <div class="card" style="padding: var(--space-4); width: 200px;">
            <div style="font-size: 40px; margin-bottom: var(--space-2);">✅</div>
            <h4>NITI Aayog</h4>
            <p style="font-size: var(--text-xs); margin-top: var(--space-1);">NGO Darpan Registered</p>
          </div>
        </div>
      </div>
    </section>
  `;
}
