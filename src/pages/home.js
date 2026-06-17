import { animateCounters } from '../utils/animations.js';
import { programs } from '../data/programs.js';
import { blogPosts } from '../data/blog-posts.js';

export function HomePage() {
  return `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <img src="/images/volunteer_team.png" alt="Volunteers helping" />
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="section-badge reveal" style="background: rgba(255,255,255,0.2); color: white; border-color: rgba(255,255,255,0.4);">NGO Registered Under UP Govt. (80G & 12A)</div>
          <h1 class="reveal delay-100">Uplifting Underprivileged, <span style="color: #FFD080;">One Step at a Time</span></h1>
          <p class="reveal delay-200">We are one of the biggest student organizations in India. Join our mission to eradicate hunger, provide education, and ensure dignity for all.</p>
          <div class="hero-ctas reveal delay-300">
            <a href="#/donate" class="btn btn-primary btn-lg">Donate Now</a>
            <a href="#/contact" class="btn btn-secondary btn-lg" style="color: white; border-color: white;">Join as Volunteer</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact Counters -->
    <section class="section" style="background: var(--color-bg-secondary); margin-top: -5px; position: relative; z-index: 2;">
      <div class="container">
        <div class="counter-grid">
          <div class="counter-item reveal-scale">
            <div class="counter-number" data-target="200000">0</div>
            <div class="counter-label">Lives Impacted</div>
          </div>
          <div class="counter-item reveal-scale delay-100">
            <div class="counter-number" data-target="500">0</div>
            <div class="counter-label">Events Conducted</div>
          </div>
          <div class="counter-item reveal-scale delay-200">
            <div class="counter-number" data-target="50">0</div>
            <div class="counter-label">Cities Reached</div>
          </div>
          <div class="counter-item reveal-scale delay-300">
            <div class="counter-number" data-target="10000">0</div>
            <div class="counter-label">Active Volunteers</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Mission / Programs preview -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <h2>Our Core Initiatives</h2>
          <p>We focus on essential pillars of development to create a sustainable impact in the lives of marginalized communities.</p>
        </div>
        
        <div class="grid grid-4">
          ${programs.map((program, i) => `
            <div class="card reveal delay-${i * 100}">
              <div class="card-icon">${program.icon}</div>
              <h3>${program.title}</h3>
              <p>${program.shortDesc}</p>
              <a href="#/programs" class="btn btn-ghost" style="margin-top: var(--space-4); padding-left: 0;">Learn more →</a>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Quote / Testimonial -->
    <section class="section" style="background: var(--color-bg-tertiary);">
      <div class="container">
        <div class="carousel reveal">
          <div class="testimonial-card">
            <p class="testimonial-quote">"If we all do something, then together there is no problem that we cannot solve!"</p>
            <p class="testimonial-author">Prashant Shukla</p>
            <p class="testimonial-role">Founder, NayePankh Foundation</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Updates -->
    <section class="section">
      <div class="container">
        <div class="flex-between reveal" style="margin-bottom: var(--space-10);">
          <h2>Recent Updates</h2>
          <a href="#/blog" class="btn btn-secondary">View All</a>
        </div>
        
        <div class="grid grid-3">
          ${blogPosts.slice(0, 3).map((post, i) => `
            <div class="blog-card reveal delay-${i * 100}">
              <img src="${post.image}" alt="${post.title}" class="blog-card-image" />
              <div class="blog-card-body">
                <div class="blog-card-date">${post.date}</div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="section" style="background: linear-gradient(135deg, var(--color-bg-card), var(--color-bg-tertiary)); text-align: center;">
      <div class="container reveal-scale">
        <h2 style="font-size: var(--text-5xl); margin-bottom: var(--space-4);">Be the Change You Wish to See</h2>
        <p style="font-size: var(--text-xl); max-width: 600px; margin: 0 auto var(--space-8);">Your small contribution can bring a huge smile to someone's face today.</p>
        <a href="#/donate" class="btn btn-primary btn-lg animate-pulse" style="font-size: var(--text-xl); padding: var(--space-5) var(--space-12);">Donate Now</a>
      </div>
    </section>
  `;
}

// Function to run after page renders
HomePage.afterRender = () => {
  animateCounters();
};
