import { HomePage } from './pages/home.js';
import { AboutPage } from './pages/about.js';
import { ProgramsPage } from './pages/programs.js';
import { GalleryPage } from './pages/gallery.js';
import { DonatePage } from './pages/donate.js';
import { ContactPage } from './pages/contact.js';
import { BlogPage } from './pages/blog.js';
import { initScrollAnimations } from './utils/animations.js';

// Define routes mapping
const routes = {
  '/': { name: 'Home', component: HomePage, title: 'NayePankh Foundation | Govt. Registered NGO' },
  '/about': { name: 'About Us', component: AboutPage, title: 'About Us | NayePankh Foundation' },
  '/programs': { name: 'Our Programs', component: ProgramsPage, title: 'Our Programs | NayePankh Foundation' },
  '/gallery': { name: 'Gallery', component: GalleryPage, title: 'Gallery | NayePankh Foundation' },
  '/donate': { name: 'Donate', component: DonatePage, title: 'Donate | NayePankh Foundation' },
  '/contact': { name: 'Contact', component: ContactPage, title: 'Contact Us | NayePankh Foundation' },
  '/blog': { name: 'Blog', component: BlogPage, title: 'Blog & Updates | NayePankh Foundation' },
};

export function initRouter() {
  // Handle route change
  const handleRouteChange = async () => {
    const hash = window.location.hash || '#/';
    const path = hash.replace('#', '');
    
    // Exact match or fallback to home
    const route = routes[path] || routes['/'];
    
    // Update title
    document.title = route.title;
    
    // Update active nav link
    updateNavLinks(path);
    
    // Render component
    const appElement = document.getElementById('app');
    
    // Simple exit animation
    appElement.style.opacity = '0';
    
    setTimeout(async () => {
      // Scroll to top instantly
      window.scrollTo(0, 0);
      
      // Load and inject content
      try {
        const content = await route.component();
        appElement.innerHTML = content;
        
        // Setup any page specific JS after render
        if (route.component.afterRender) {
          setTimeout(route.component.afterRender, 0);
        }
        
        // Re-initialize global scroll animations for new content
        setTimeout(initScrollAnimations, 50);
        
      } catch (error) {
        console.error("Error loading route:", error);
        appElement.innerHTML = `
          <div class="section flex-center" style="min-height: 60vh;">
            <div class="text-center">
              <h2>Oops! Something went wrong.</h2>
              <p>We couldn't load this page. Please try again.</p>
              <a href="#/" class="btn btn-primary" style="margin-top: var(--space-4);">Go Home</a>
            </div>
          </div>
        `;
      }
      
      // Enter animation
      appElement.style.opacity = '1';
      appElement.classList.add('page-enter');
      
      setTimeout(() => {
        appElement.classList.remove('page-enter');
      }, 500);
      
    }, 200);
  };

  // Listen for hash changes
  window.addEventListener('hashchange', handleRouteChange);
  
  // Initial load
  handleRouteChange();
}

function updateNavLinks(currentPath) {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
