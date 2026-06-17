import { blogPosts } from '../data/blog-posts.js';

export function BlogPage() {
  return `
    <header class="page-header">
      <div class="container reveal">
        <h1>Blog & Updates</h1>
        <p>Read about our latest campaigns, impact stories, and foundation news.</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <!-- Featured Post -->
        ${blogPosts.length > 0 ? `
          <div class="card reveal" style="padding: 0; overflow: hidden; margin-bottom: var(--space-12);">
            <div class="grid grid-2" style="gap: 0; align-items: stretch;">
              <div style="height: 100%; min-height: 300px;">
                <img src="${blogPosts[0].image}" alt="${blogPosts[0].title}" style="width: 100%; height: 100%; object-fit: cover;" />
              </div>
              <div style="padding: var(--space-8); display: flex; flex-direction: column; justify-content: center;">
                <div class="section-badge" style="align-self: flex-start;">Featured</div>
                <div style="font-size: var(--text-sm); color: var(--color-primary); font-weight: 600; margin-bottom: var(--space-2);">${blogPosts[0].date}</div>
                <h2 style="margin-bottom: var(--space-4);">${blogPosts[0].title}</h2>
                <p style="margin-bottom: var(--space-6); font-size: var(--text-lg);">${blogPosts[0].excerpt}</p>
                <a href="#/blog/${blogPosts[0].id}" class="btn btn-secondary" style="align-self: flex-start;">Read Full Story</a>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="section-header text-left reveal" style="margin-bottom: var(--space-8);">
          <h2>Latest Updates</h2>
        </div>

        <div class="grid grid-3">
          ${blogPosts.slice(1).map((post, i) => `
            <div class="blog-card reveal delay-${(i % 3) * 100}">
              <img src="${post.image}" alt="${post.title}" class="blog-card-image" />
              <div class="blog-card-body">
                <div class="flex-between" style="margin-bottom: var(--space-2);">
                  <span style="font-size: var(--text-xs); background: var(--color-bg-tertiary); padding: 2px 8px; border-radius: var(--radius-sm);">${post.category}</span>
                  <span class="blog-card-date" style="margin-bottom: 0;">${post.date}</span>
                </div>
                <h3>${post.title}</h3>
                <p style="margin-bottom: var(--space-4);">${post.excerpt}</p>
                <a href="#/blog/${post.id}" class="btn btn-ghost" style="padding-left: 0;">Read More →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
