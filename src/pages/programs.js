import { programs } from '../data/programs.js';

export function ProgramsPage() {
  return `
    <header class="page-header">
      <div class="container reveal">
        <h1>Our Programs</h1>
        <p>Comprehensive initiatives aimed at holistic development of underprivileged communities.</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="grid" style="gap: var(--space-16);">
          ${programs.map((program, index) => `
            <div class="grid grid-2 reveal" style="align-items: center; gap: var(--space-10);">
              <div style="${index % 2 !== 0 ? 'order: 2;' : ''}">
                <img src="${program.image}" alt="${program.title}" style="border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); width: 100%; height: 400px; object-fit: cover;" />
              </div>
              <div style="${index % 2 !== 0 ? 'order: 1;' : ''}">
                <div style="font-size: 48px; margin-bottom: var(--space-4);">${program.icon}</div>
                <h2 style="margin-bottom: var(--space-4);">${program.title}</h2>
                <div class="section-badge">${program.impact}</div>
                <p style="margin-bottom: var(--space-6); font-size: var(--text-lg);">${program.longDesc}</p>
                <a href="#/donate" class="btn btn-secondary">Support this cause</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="section" style="background: var(--color-primary); color: white; text-align: center;">
      <div class="container reveal-scale">
        <h2 style="color: white; margin-bottom: var(--space-4);">Want to be part of our programs?</h2>
        <p style="color: rgba(255,255,255,0.9); font-size: var(--text-lg); max-width: 600px; margin: 0 auto var(--space-8);">Join our network of 10,000+ volunteers across India and help us conduct these drives.</p>
        <a href="#/contact" class="btn btn-secondary" style="background: white; border-color: white; color: var(--color-primary);">Join as Volunteer</a>
      </div>
    </section>
  `;
}
