export function Navbar() {
  return `
    <div class="container">
      <a href="#/" class="nav-logo">
        <img src="/public/favicon.png" alt="NayePankh Logo" onerror="this.src='https://ui-avatars.com/api/?name=NP&background=E85D2A&color=fff&rounded=true'" />
        <span>NayePankh</span>
      </a>
      
      <div class="nav-toggle" aria-label="Toggle navigation">
        <span></span>
        <span></span>
        <span></span>
      </div>
      
      <div class="nav-menu">
        <ul class="nav-links">
          <li><a href="#/" class="nav-link">Home</a></li>
          <li><a href="#/about" class="nav-link">About Us</a></li>
          <li><a href="#/programs" class="nav-link">Programs</a></li>
          <li><a href="#/gallery" class="nav-link">Gallery</a></li>
          <li><a href="#/blog" class="nav-link">Blog</a></li>
          <li><a href="#/contact" class="nav-link">Contact</a></li>
        </ul>
        
        <div class="nav-cta">
          <a href="#/donate" class="btn btn-primary">Donate Now</a>
        </div>
      </div>
    </div>
  `;
}
