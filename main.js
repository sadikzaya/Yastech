// XWriters Pro - Main JavaScript File
// Vanilla JavaScript implementation with all interactive functionality

class XWritersPro {
  constructor() {
    this.state = {
      activeSection: 'writing-assistant',
      searchQuery: '',
      notifications: 3,
      highContrast: false,
      fontSize: 'medium',
      mobileMenuOpen: false,
      showShortcuts: false,
      showSearch: false,
      showAccessibility: false,
      focusedSearchIndex: 0
    }

// Additional Utility Functions

// Debounce helper for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle helper for scroll/resize events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Animation utilities
const animations = {
  fadeIn: (element, duration = 300) => {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    setTimeout(() => element.style.opacity = '1', 10);
  },

  slideIn: (element, direction = 'up', duration = 300) => {
    const transforms = {
      up: 'translateY(20px)',
      down: 'translateY(-20px)',
      left: 'translateX(20px)',
      right: 'translateX(-20px)'
    };
    element.style.transform = transforms[direction];
    element.style.opacity = '0';
    element.style.transition = `all ${duration}ms ease-out`;
    setTimeout(() => {
      element.style.transform = 'translate(0)';
      element.style.opacity = '1';
    }, 10);
  },

  pulse: (element) => {
    element.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => element.style.animation = '', 500);
  }
};

// Enhanced Writing Assistant Module
class WritingAssistant {
  constructor() {
    this.text = '';
    this.suggestions = [];
    this.engagementScore = 0;
    this.voiceMatch = 0;
  }

  analyze(text) {
    this.text = text;
    this.calculateEngagementScore();
    this.calculateVoiceMatch();
    this.generateSuggestions();
    return {
      score: this.engagementScore,
      voiceMatch: this.voiceMatch,
      suggestions: this.suggestions
    };
  }

  calculateEngagementScore() {
    let score = 50;
    if (this.text.includes('?')) score += 10;
    if (this.text.match(/\d+/)) score += 8;
    if (this.text.includes('🧵') || this.text.includes('thread')) score += 12;
    if (this.text.match(/\n/g)?.length > 0) score += 5;
    if (this.text.toLowerCase().includes('tip') || this.text.toLowerCase().includes('hack')) score += 10;
    if (this.text.length > 100 && this.text.length < 250) score += 15;
    this.engagementScore = Math.min(score, 95);
  }

  calculateVoiceMatch() {
    let voice = 60;
    if (this.text.match(/[.!?]$/)) voice += 10;
    if (this.text.split(' ').length > 10) voice += 15;
    if (!this.text.match(/[A-Z]{3,}/)) voice += 10;
    this.voiceMatch = Math.min(voice, 92);
  }

  generateSuggestions() {
    this.suggestions = [];
    
    if (!this.text.includes('?') && this.text.length > 30) {
      this.suggestions.push({
        type: 'engagement',
        text: 'Add a question to boost engagement by 23%',
        action: 'Add "What do you think?" at the end'
      });
    }
    
    if (!this.text.match(/\d+/) && this.text.length > 50) {
      this.suggestions.push({
        type: 'specificity',
        text: 'Include specific numbers for 31% higher credibility',
        action: 'Try: "3 ways" or "increased by 50%"'
      });
    }
    
    if (this.text.length < 100) {
      this.suggestions.push({
        type: 'length',
        text: 'Posts between 100-250 characters get 2x engagement',
        action: 'Expand your idea with an example'
      });
    }
  }
}

// Analytics Dashboard Module
class AnalyticsDashboard {
  constructor() {
    this.metrics = {
      impressions: 127500,
      engagementRate: 4.8,
      clicks: 3247,
      shares: 892
    };
    this.timeRange = '30';
  }

  getMetrics() {
    return this.metrics;
  }

  setTimeRange(range) {
    this.timeRange = range;
    return this.generateChartData(parseInt(range));
  }

  generateChartData(days) {
    return Array.from({ length: days }, (_, i) => ({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      impressions: Math.floor(Math.random() * 5000) + 2000,
      engagement: Math.floor(Math.random() * 500) + 100,
      clicks: Math.floor(Math.random() * 300) + 50,
    }));
  }
}

// Hook Generator Module
class HookGenerator {
  constructor() {
    this.templates = {
      question: [
        'What if {topic} could change everything?',
        'Why does nobody talk about {topic}?',
        'Are you making this {topic} mistake?',
        'What\'s the secret to {topic} that experts won\'t tell you?',
        'How would your life change if you mastered {topic}?'
      ],
      statistic: [
        '87% of people get {topic} wrong. Here\'s why:',
        'Only 3% know this about {topic}.',
        '{topic} increased my results by 312%. Here\'s how:',
        'The data on {topic} will shock you.',
        'Studies show {topic} is 5x more effective when you do this:'
      ],
      story: [
        'I spent 3 years struggling with {topic}. Then everything changed.',
        'They laughed at my {topic} approach. Now they\'re copying it.',
        'My {topic} journey went from zero to hero in 6 months.',
        'I failed at {topic} 17 times. Attempt #18 changed everything.',
        'Everyone said {topic} was impossible. I proved them wrong.'
      ]
    };
  }

  generate(topic, style = 'question') {
    const templates = this.templates[style] || this.templates.question;
    return templates.map((template, idx) => ({
      id: Date.now() + idx,
      text: template.replace('{topic}', topic),
      style,
      engagementScore: Math.floor(Math.random() * 30) + 70
    }));
  }
}

// Content Calendar Module
class ContentCalendar {
  constructor() {
    this.posts = [
      { id: 1, date: '2025-09-25', time: '09:00', content: 'Morning motivation post', type: 'thread', status: 'scheduled' },
      { id: 2, date: '2025-09-25', time: '14:00', content: 'Tips for growing on X', type: 'single', status: 'scheduled' },
      { id: 3, date: '2025-09-26', time: '10:00', content: 'AI writing tools review', type: 'thread', status: 'scheduled' }
    ];
  }

  getPosts() {
    return this.posts;
  }

  addPost(post) {
    this.posts.push({ ...post, id: Date.now() });
    return this.posts;
  }

  deletePost(id) {
    this.posts = this.posts.filter(p => p.id !== id);
    return this.posts;
  }

  updatePost(id, updates) {
    this.posts = this.posts.map(p => p.id === id ? { ...p, ...updates } : p);
    return this.posts;
  }
}

// Voice Training Module
class VoiceTraining {
  constructor() {
    this.profile = {
      formality: 50,
      humor: 50,
      technicality: 50,
      brevity: 50,
      emotion: 50
    };
  }

  analyze(samples) {
    const wordCount = samples.split(' ').length;
    const hasEmojis = /[\u{1F600}-\u{1F64F}]/u.test(samples);
    const hasQuestions = samples.includes('?');
    const avgWordLength = samples.split(' ').reduce((acc, word) => acc + word.length, 0) / wordCount;
    
    this.profile = {
      formality: avgWordLength > 6 ? 70 : 40,
      humor: hasEmojis ? 65 : 35,
      technicality: avgWordLength > 7 ? 75 : 45,
      brevity: wordCount < 50 ? 70 : 40,
      emotion: hasQuestions || hasEmojis ? 60 : 40
    };

    return this.profile;
  }

  updateProfile(updates) {
    this.profile = { ...this.profile, ...updates };
    return this.profile;
  }

  generatePreview(baseText) {
    const { formality, humor, technicality, brevity, emotion } = this.profile;
    
    if (formality > 70) {
      return "The fundamental principle underlying success on the X platform is predicated upon consistent engagement and authentic self-expression.";
    } else if (formality < 30) {
      return "Real talk: you'll crush it on X if you just show up every day and be yourself 💯";
    }
    
    if (humor > 70 && formality < 50) {
      return "Hot take: crushing it on X is basically like going to the gym. Show up consistently, don't be fake, and you'll get swole 💪😂";
    }
    
    if (technicality > 70) {
      return "Success metrics on X correlate directly with post frequency optimization and maintaining authentic user engagement patterns.";
    }
    
    if (brevity > 70) {
      return "X success = consistency + being real. That's it.";
    }
    
    return baseText;
  }
}

// Initialize modules
window.XWritersModules = {
  WritingAssistant,
  AnalyticsDashboard,
  HookGenerator,
  ContentCalendar,
  VoiceTraining,
  animations,
  debounce,
  throttle
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  
  if (appContainer) {
    // Initialize the app immediately if container exists
    new XWritersPro();
  }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = XWritersPro;
};

    this.navItems = [
      { id: 'home', label: 'Home', shortcut: 'H', path: [] },
      { id: 'writing-assistant', label: 'Writing Assistant', shortcut: 'W', path: ['Tools'] },
      { id: 'analytics', label: 'Analytics', shortcut: 'A', path: ['Insights'] },
      { id: 'voice-training', label: 'Voice Training', shortcut: 'V', path: ['Tools'] },
      { id: 'calendar', label: 'Calendar', shortcut: 'C', path: ['Planning'] },
      { id: 'hook-generator', label: 'Hook Generator', shortcut: 'G', path: ['Tools'] },
      { id: 'community', label: 'Community', shortcut: 'M', path: ['Social'] },
      { id: 'competitor', label: 'Competitor Analysis', shortcut: 'T', path: ['Insights'] }
    ];

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupKeyboardShortcuts();
    this.render();
    this.loadPreferences();
  }

  // State Management
  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.render();
  }

  // Local Storage for Preferences
  loadPreferences() {
    const saved = localStorage.getItem('xwriters-preferences');
    if (saved) {
      const prefs = JSON.parse(saved);
      this.setState({
        highContrast: prefs.highContrast || false,
        fontSize: prefs.fontSize || 'medium'
      });
    }
  }

  savePreferences() {
    localStorage.setItem('xwriters-preferences', JSON.stringify({
      highContrast: this.state.highContrast,
      fontSize: this.state.fontSize
    }));
  }

  // Event Listeners
  setupEventListeners() {
    // Navigation clicks
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-nav-item]')) {
        const id = e.target.closest('[data-nav-item]').dataset.navItem;
        this.setState({ activeSection: id });
      }

      if (e.target.closest('[data-action="search"]')) {
        this.setState({ showSearch: true });
        setTimeout(() => document.getElementById('search-input')?.focus(), 100);
      }

      if (e.target.closest('[data-action="shortcuts"]')) {
        this.setState({ showShortcuts: true });
      }

      if (e.target.closest('[data-action="accessibility"]')) {
        this.setState({ showAccessibility: true });
      }

      if (e.target.closest('[data-action="close-modal"]')) {
        this.setState({ 
          showSearch: false, 
          showShortcuts: false, 
          showAccessibility: false 
        });
      }

      if (e.target.closest('[data-action="toggle-contrast"]')) {
        this.setState({ highContrast: !this.state.highContrast });
        this.savePreferences();
      }

      if (e.target.closest('[data-font-size]')) {
        const size = e.target.closest('[data-font-size]').dataset.fontSize;
        this.setState({ fontSize: size });
        this.savePreferences();
      }

      if (e.target.closest('[data-action="mobile-menu"]')) {
        this.setState({ mobileMenuOpen: !this.state.mobileMenuOpen });
      }
    });

    // Search input
    document.addEventListener('input', (e) => {
      if (e.target.id === 'search-input') {
        this.setState({ searchQuery: e.target.value, focusedSearchIndex: 0 });
      }
    });

    // Close modals on overlay click
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        this.setState({ 
          showSearch: false, 
          showShortcuts: false, 
          showAccessibility: false 
        });
      }
    });
  }

  // Keyboard Shortcuts
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;

      // Quick search: Cmd/Ctrl + K
      if (isCmdOrCtrl && e.key === 'k') {
        e.preventDefault();
        this.setState({ showSearch: true });
        setTimeout(() => document.getElementById('search-input')?.focus(), 100);
      }

      // Shortcuts modal: Cmd/Ctrl + /
      if (isCmdOrCtrl && e.key === '/') {
        e.preventDefault();
        this.setState({ showShortcuts: true });
      }

      // Accessibility: Cmd/Ctrl + Shift + A
      if (isCmdOrCtrl && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        this.setState({ showAccessibility: true });
      }

      // Navigation shortcuts: Cmd/Ctrl + [key]
      if (isCmdOrCtrl && !e.shiftKey) {
        const shortcut = e.key.toUpperCase();
        const item = this.navItems.find(item => item.shortcut === shortcut);
        if (item) {
          e.preventDefault();
          this.setState({ activeSection: item.id });
        }
      }

      // Arrow navigation in search
      if (this.state.showSearch) {
        const filtered = this.getFilteredNavItems();
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const newIndex = (this.state.focusedSearchIndex + 1) % filtered.length;
          this.setState({ focusedSearchIndex: newIndex });
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          const newIndex = this.state.focusedSearchIndex === 0 
            ? filtered.length - 1 
            : this.state.focusedSearchIndex - 1;
          this.setState({ focusedSearchIndex: newIndex });
        }
        if (e.key === 'Enter' && filtered[this.state.focusedSearchIndex]) {
          e.preventDefault();
          this.setState({ 
            activeSection: filtered[this.state.focusedSearchIndex].id,
            showSearch: false,
            searchQuery: ''
          });
        }
      }

      // Close modals: Escape
      if (e.key === 'Escape') {
        this.setState({ 
          showSearch: false, 
          showShortcuts: false, 
          showAccessibility: false,
          mobileMenuOpen: false
        });
      }
    });
  }

  // Helper Functions
  getFilteredNavItems() {
    if (!this.state.searchQuery) return this.navItems;
    return this.navItems.filter(item => 
      item.label.toLowerCase().includes(this.state.searchQuery.toLowerCase())
    );
  }

  getCurrentNav() {
    return this.navItems.find(item => item.id === this.state.activeSection);
  }

  getBreadcrumbs() {
    const current = this.getCurrentNav();
    return current?.path.length > 0 
      ? [...current.path, current.label] 
      : [current?.label];
  }

  // Rendering
  render() {
    const app = document.getElementById('app');
    if (!app) return;

    const { highContrast, fontSize } = this.state;
    const fontSizeClass = fontSize === 'small' ? 'text-sm' : fontSize === 'large' ? 'text-lg' : 'text-base';
    
    app.className = `min-h-screen ${highContrast ? 'bg-black' : 'bg-[#fefefe]'} ${fontSizeClass} transition-colors duration-300`;
    app.innerHTML = this.getHTML();

    // Update font family
    if (!highContrast) {
      app.style.fontFamily = "'Suisse Int\\'l', -apple-system, BlinkMacSystemFont, sans-serif";
    } else {
      app.style.fontFamily = "system-ui";
    }
  }

  getHTML() {
    const { highContrast, activeSection, notifications, showSearch, showShortcuts, showAccessibility } = this.state;
    const breadcrumbs = this.getBreadcrumbs();
    const currentNav = this.getCurrentNav();

    // Get the content for the active section
    const sectionContent = this.getSectionContent();

    return `
      <!-- Fixed Header -->
      <nav class="fixed top-0 w-full z-50 ${
        highContrast 
          ? 'bg-black border-b-2 border-white' 
          : 'bg-[#fefefe]/80 backdrop-blur-md border-b border-[#2d2d2d]/10'
      } transition-all duration-300" role="navigation" aria-label="Main navigation">
        <div class="max-w-[1280px] mx-auto px-6">
          <div class="flex items-center justify-between h-20">
            <!-- Logo -->
            <div class="flex items-center gap-3">
              <div class="${highContrast ? 'bg-[#d4a574]' : 'bg-[#7c9885]'} w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105">
                <span class="${highContrast ? 'text-black' : 'text-[#fefefe]'} font-bold text-xl" style="font-family: 'Tiempos Headline', Georgia, serif">X</span>
              </div>
              <span class="text-2xl font-medium ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">XWriters Pro</span>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-3">
              <button data-action="search" aria-label="Quick search" class="p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>

              <button class="relative p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${notifications > 0 ? `<span class="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c85a54] rounded-full"></span>` : ''}
              </button>

              <button data-action="accessibility" aria-label="Accessibility settings" class="p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </button>

              <button data-action="shortcuts" aria-label="Keyboard shortcuts" class="hidden md:block p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Breadcrumb -->
      <nav class="fixed top-20 w-full z-40 ${
        highContrast ? 'bg-black border-b-2 border-white' : 'bg-[#f5f5f5] border-b border-[#2d2d2d]/10'
      }" aria-label="Breadcrumb">
        <div class="max-w-[1280px] mx-auto px-6 py-4">
          <div class="flex items-center gap-2 text-sm">
            <svg class="w-4 h-4 ${highContrast ? 'text-white' : 'text-[#8a8a8a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            ${breadcrumbs.map((crumb, idx) => `
              <svg class="w-4 h-4 ${highContrast ? 'text-white' : 'text-[#8a8a8a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
              <span class="${idx === breadcrumbs.length - 1 
                ? highContrast ? 'font-semibold text-[#d4a574]' : 'font-medium text-[#1a1a1a]'
                : highContrast ? 'text-white' : 'text-[#8a8a8a]'
              }">${crumb}</span>
            `).join('')}
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="flex max-w-[1280px] mx-auto pt-36">
        <!-- Sidebar -->
        <aside class="hidden lg:block w-64 ${
          highContrast ? 'bg-black border-r-2 border-white' : 'bg-[#fefefe] border-r border-[#2d2d2d]/10'
        } min-h-screen sticky top-36 self-start">
          <div class="p-6">
            <nav class="space-y-2">
              ${this.navItems.map(item => `
                <button 
                  data-nav-item="${item.id}"
                  class="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                    activeSection === item.id
                      ? highContrast 
                        ? 'bg-[#d4a574] text-black' 
                        : 'bg-[#7c9885]/10 text-[#7c9885] border border-[#7c9885]/20'
                      : highContrast 
                        ? 'text-white hover:bg-[#2d2d2d]' 
                        : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
                  }"
                >
                  <span class="font-medium">${item.label}</span>
                  <kbd class="px-2 py-0.5 text-xs rounded border opacity-0 group-hover:opacity-100 transition-opacity ${
                    activeSection === item.id
                      ? highContrast ? 'bg-black/20 text-black border-black/30' : 'bg-[#7c9885]/20 text-[#7c9885] border-[#7c9885]/30'
                      : highContrast ? 'bg-[#2d2d2d] text-white border-white/30' : 'bg-[#f5f5f5] text-[#8a8a8a] border-[#2d2d2d]/20'
                  }">⌘${item.shortcut}</kbd>
                </button>
              `).join('')}
            </nav>
          </div>
        </aside>

        <!-- Content Area -->
        <main class="flex-1 p-6 lg:p-8">
          ${sectionContent}
        </main>
      </div>

      <!-- Search Modal -->
      ${showSearch ? `
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 pt-20 modal-overlay">
          <div class="${highContrast ? 'bg-black border-2 border-white' : 'bg-[#fefefe] border border-[#2d2d2d]/10'} rounded-2xl max-w-2xl w-full mx-4 shadow-2xl">
            <div class="p-4">
              <input
                type="text"
                id="search-input"
                placeholder="Search for tools, features, or actions..."
                class="w-full px-4 py-3 bg-transparent border-0 focus:outline-none text-lg ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}"
                value="${this.state.searchQuery}"
              />
            </div>
            <div class="max-h-96 overflow-y-auto p-2">
              ${this.getFilteredNavItems().map((item, idx) => `
                <button 
                  data-nav-item="${item.id}"
                  class="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                    idx === this.state.focusedSearchIndex 
                      ? highContrast ? 'bg-[#2d2d2d]' : 'bg-[#f5f5f5]'
                      : 'hover:bg-[#f5f5f5]'
                  }"
                >
                  <span class="${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">${item.label}</span>
                  <kbd class="px-2 py-1 text-xs rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#8a8a8a] border border-[#2d2d2d]/20'}">⌘${item.shortcut}</kbd>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Accessibility Modal -->
      ${showAccessibility ? `
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 modal-overlay">
          <div class="${
            highContrast ? 'bg-black border-2 border-white' : 'bg-[#fefefe] border border-[#2d2d2d]/10'
          } rounded-2xl max-w-2xl w-full shadow-2xl">
            <div class="p-6 flex items-center justify-between border-b ${highContrast ? 'border-white' : 'border-[#2d2d2d]/10'}">
              <h2 class="text-2xl font-medium ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
                Accessibility Settings
              </h2>
              <button data-action="close-modal" class="p-2 rounded-lg transition-all ${highContrast ? 'hover:bg-[#2d2d2d]' : 'hover:bg-[#f5f5f5]'}">
                <svg class="w-5 h-5 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            
            <div class="p-6 space-y-6">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-medium mb-1 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">High Contrast Mode</div>
                  <div class="text-sm text-[#8a8a8a]">Increases contrast for better visibility</div>
                </div>
                <button data-action="toggle-contrast" class="relative w-14 h-7 rounded-full transition-colors ${
                  highContrast ? 'bg-[#d4a574]' : 'bg-[#7c9885]'
                }">
                  <span class="absolute w-6 h-6 bg-white rounded-full top-0.5 transition-transform ${
                    highContrast ? 'translate-x-7 left-0.5' : 'left-0.5'
                  }"></span>
                </button>
              </div>

              <div>
                <label class="font-medium block mb-3 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Text Size</label>
                <div class="flex gap-3">
                  ${['small', 'medium', 'large'].map(size => `
                    <button
                      data-font-size="${size}"
                      class="flex-1 px-4 py-3 rounded-lg border-2 transition-all capitalize ${
                        this.state.fontSize === size
                          ? highContrast 
                            ? 'bg-[#d4a574] text-black border-[#d4a574]' 
                            : 'bg-[#7c9885] text-white border-[#7c9885]'
                          : highContrast 
                            ? 'border-white text-white hover:bg-[#2d2d2d]' 
                            : 'border-[#2d2d2d]/20 text-[#8a8a8a] hover:border-[#7c9885]/50'
                      }"
                    >${size}</button>
                  `).join('')}
                </div>
              </div>

              <div class="p-4 rounded-lg ${
                highContrast ? 'bg-[#2d2d2d] border border-white/20' : 'bg-[#f5f5f5] border border-[#2d2d2d]/10'
              }">
                <h3 class="font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Screen Reader Support</h3>
                <p class="text-sm text-[#8a8a8a]">Full WCAG 2.1 AA compliance with semantic HTML and ARIA labels</p>
              </div>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  getSectionContent() {
    const { highContrast, activeSection } = this.state;
    
    switch(activeSection) {
      case 'writing-assistant':
        return this.getWritingAssistantHTML();
      case 'analytics':
        return this.getAnalyticsHTML();
      case 'home':
      default:
        return this.getHomeHTML();
    }
  }

  getHomeHTML() {
    const { highContrast } = this.state;
    return `
      <div class="${
        highContrast 
          ? 'bg-[#2d2d2d] border-2 border-white' 
          : 'bg-[#fefefe] border border-[#2d2d2d]/10 shadow-sm'
      } rounded-2xl p-8 lg:p-12 min-h-[600px]">
        <h2 class="text-4xl font-medium mb-4 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
          Welcome to XWriters Pro
        </h2>
        <p class="text-lg mb-8 text-[#8a8a8a]">
          Experience AI-enhanced writing with XWriters Pro's editorial-grade tools.
        </p>

        <!-- Feature Cards -->
        <div class="grid md:grid-cols-2 gap-6 mt-8">
          <div class="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
            highContrast 
              ? 'bg-[#2d2d2d] border-white/20 hover:border-white' 
              : 'bg-[#f5f5f5] border-[#2d2d2d]/10 hover:border-[#7c9885]/30'
          }">
            <h3 class="text-lg font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Keyboard Shortcuts</h3>
            <p class="text-sm text-[#8a8a8a]">Press <kbd class="px-2 py-1 rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#1a1a1a] border border-[#2d2d2d]/20'}">⌘/</kbd> to view all</p>
          </div>

          <div class="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
            highContrast 
              ? 'bg-[#2d2d2d] border-white/20 hover:border-white' 
              : 'bg-[#f5f5f5] border-[#2d2d2d]/10 hover:border-[#e8a598]/30'
          }">
            <h3 class="text-lg font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Accessibility</h3>
            <p class="text-sm text-[#8a8a8a]">Press <kbd class="px-2 py-1 rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#1a1a1a] border border-[#2d2d2d]/20'}">⌘⇧A</kbd> to customize</p>
          </div>
        </div>
      </div>
    `;
  }

  getWritingAssistantHTML() {
    const { highContrast } = this.state;
    return `
      <div class="${
        highContrast 
          ? 'bg-[#2d2d2d] border-2 border-white' 
          : 'bg-[#fefefe] border border-[#2d2d2d]/10 shadow-sm'
      } rounded-2xl p-8 min-h-[600px]">
        <h2 class="text-3xl font-medium mb-6 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
          AI Writing Assistant
        </h2>
        
        <textarea 
          placeholder="Start writing your X post here... The AI will analyze and suggest improvements in real-time."
          class="w-full h-64 p-4 border-2 ${
            highContrast 
              ? 'bg-black border-white text-white' 
              : 'bg-white border-[#2d2d2d]/20 text-[#1a1a1a]'
          } rounded-lg focus:ring-2 focus:ring-[#7c9885] focus:outline-none resize-none text-lg"
        ></textarea>

        <div class="mt-6 grid md:grid-cols-3 gap-4">
          <div class="p-4 rounded-lg ${
            highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'
          }">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-1">Engagement Score</div>
            <div class="text-3xl font-bold ${highContrast ? 'text-[#d4a574]' : 'text-[#7c9885]'}">0</div>
          </div>
          
          <div class="p-4 rounded-lg ${
            highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'
          }">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-1">Voice Match</div>
            <div class="text-3xl font-bold ${highContrast ? 'text-[#d4a574]' : 'text-[#7c9885]'}">0%</div>
          </div>
          
          <div class="p-4 rounded-lg ${
            highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'
          }">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-1">Characters</div>
            <div class="text-3xl font-bold ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">0/280</div>
          </div>
        </div>
        
        <div class="mt-6 flex gap-3">
          <button class="flex-1 px-6 py-3 bg-[#7c9885] text-white rounded-lg hover:bg-[#6b8674] transition font-semibold">
            Copy Post
          </button>
          <button class="flex-1 px-6 py-3 ${
            highContrast ? 'bg-[#d4a574] text-black' : 'bg-[#e8a598] text-white'
          } rounded-lg hover:opacity-90 transition font-semibold">
            Schedule to X
          </button>
        </div>
      </div>
    `;
  }

  getAnalyticsHTML() {
    const { highContrast } = this.state;
    return `
      <div class="${
        highContrast 
          ? 'bg-[#2d2d2d] border-2 border-white' 
          : 'bg-[#fefefe] border border-[#2d2d2d]/10 shadow-sm'
      } rounded-2xl p-8 min-h-[600px]">
        <h2 class="text-3xl font-medium mb-6 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
          Performance Analytics
        </h2>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="p-4 rounded-lg ${highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'}">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-2">Total Impressions</div>
            <div class="text-2xl font-bold ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">127.5K</div>
            <div class="text-xs text-[#4a7c59] mt-1">+12.5%</div>
          </div>
          
          <div class="p-4 rounded-lg ${highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'}">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-2">Engagement Rate</div>
            <div class="text-2xl font-bold ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">4.8%</div>
            <div class="text-xs text-[#4a7c59] mt-1">+0.8%</div>
          </div>
          
          <div class="p-4 rounded-lg ${highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'}">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-2">Link Clicks</div>
            <div class="text-2xl font-bold ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">3,247</div>
            <div class="text-xs text-[#c85a54] mt-1">-2.1%</div>
          </div>
          
          <div class="p-4 rounded-lg ${highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'}">
            <div class="text-sm ${highContrast ? 'text-[#8a8a8a]' : 'text-[#8a8a8a]'} mb-2">Shares</div>
            <div class="text-2xl font-bold ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">892</div>
            <div class="text-xs text-[#4a7c59] mt-1">+18.3%</div>
          </div>
        </div>
        
        <div class="p-8 rounded-lg ${highContrast ? 'bg-black border border-white/20' : 'bg-[#f5f5f5]'} text-center">
          <div class="text-[#8a8a8a]">📊 Chart visualization would appear here</div>
          <div class="text-sm text-[#8a8a8a] mt-2">Analytics dashboard with interactive charts coming soon</div>
        </div>
      </div>
    `;
  }Section, notifications, showSearch, showShortcuts, showAccessibility } = this.state;
    const breadcrumbs = this.getBreadcrumbs();
    const currentNav = this.getCurrentNav();

    return `
      <!-- Fixed Header -->
      <nav class="fixed top-0 w-full z-50 ${
        highContrast 
          ? 'bg-black border-b-2 border-white' 
          : 'bg-[#fefefe]/80 backdrop-blur-md border-b border-[#2d2d2d]/10'
      } transition-all duration-300" role="navigation" aria-label="Main navigation">
        <div class="max-w-[1280px] mx-auto px-6">
          <div class="flex items-center justify-between h-20">
            <!-- Logo -->
            <div class="flex items-center gap-3">
              <div class="${highContrast ? 'bg-[#d4a574]' : 'bg-[#7c9885]'} w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105">
                <span class="${highContrast ? 'text-black' : 'text-[#fefefe]'} font-bold text-xl" style="font-family: 'Tiempos Headline', Georgia, serif">X</span>
              </div>
              <span class="text-2xl font-medium ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">XWriters Pro</span>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-3">
              <button data-action="search" aria-label="Quick search" class="p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>

              <button class="relative p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                ${notifications > 0 ? `<span class="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c85a54] rounded-full"></span>` : ''}
              </button>

              <button data-action="accessibility" aria-label="Accessibility settings" class="p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </button>

              <button data-action="shortcuts" aria-label="Keyboard shortcuts" class="hidden md:block p-2.5 rounded-lg transition-all duration-200 ${
                highContrast ? 'text-white hover:bg-[#2d2d2d]' : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
              }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Breadcrumb -->
      <nav class="fixed top-20 w-full z-40 ${
        highContrast ? 'bg-black border-b-2 border-white' : 'bg-[#f5f5f5] border-b border-[#2d2d2d]/10'
      }" aria-label="Breadcrumb">
        <div class="max-w-[1280px] mx-auto px-6 py-4">
          <div class="flex items-center gap-2 text-sm">
            <svg class="w-4 h-4 ${highContrast ? 'text-white' : 'text-[#8a8a8a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            ${breadcrumbs.map((crumb, idx) => `
              <svg class="w-4 h-4 ${highContrast ? 'text-white' : 'text-[#8a8a8a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
              <span class="${idx === breadcrumbs.length - 1 
                ? highContrast ? 'font-semibold text-[#d4a574]' : 'font-medium text-[#1a1a1a]'
                : highContrast ? 'text-white' : 'text-[#8a8a8a]'
              }">${crumb}</span>
            `).join('')}
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="flex max-w-[1280px] mx-auto pt-36">
        <!-- Sidebar -->
        <aside class="hidden lg:block w-64 ${
          highContrast ? 'bg-black border-r-2 border-white' : 'bg-[#fefefe] border-r border-[#2d2d2d]/10'
        } min-h-screen sticky top-36 self-start">
          <div class="p-6">
            <nav class="space-y-2">
              ${this.navItems.map(item => `
                <button 
                  data-nav-item="${item.id}"
                  class="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                    activeSection === item.id
                      ? highContrast 
                        ? 'bg-[#d4a574] text-black' 
                        : 'bg-[#7c9885]/10 text-[#7c9885] border border-[#7c9885]/20'
                      : highContrast 
                        ? 'text-white hover:bg-[#2d2d2d]' 
                        : 'text-[#8a8a8a] hover:text-[#1a1a1a] hover:bg-[#f5f5f5]'
                  }"
                >
                  <span class="font-medium">${item.label}</span>
                  <kbd class="px-2 py-0.5 text-xs rounded border opacity-0 group-hover:opacity-100 transition-opacity ${
                    activeSection === item.id
                      ? highContrast ? 'bg-black/20 text-black border-black/30' : 'bg-[#7c9885]/20 text-[#7c9885] border-[#7c9885]/30'
                      : highContrast ? 'bg-[#2d2d2d] text-white border-white/30' : 'bg-[#f5f5f5] text-[#8a8a8a] border-[#2d2d2d]/20'
                  }">⌘${item.shortcut}</kbd>
                </button>
              `).join('')}
            </nav>
          </div>
        </aside>

        <!-- Content -->
        <main class="flex-1 p-6 lg:p-8">
          <div class="${
            highContrast 
              ? 'bg-[#2d2d2d] border-2 border-white' 
              : 'bg-[#fefefe] border border-[#2d2d2d]/10 shadow-sm'
          } rounded-2xl p-8 lg:p-12 min-h-[600px]">
            <h2 class="text-4xl font-medium mb-4 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
              ${currentNav?.label}
            </h2>
            <p class="text-lg mb-8 text-[#8a8a8a]">
              Experience AI-enhanced writing with XWriters Pro's editorial-grade tools.
            </p>

            <!-- Feature Cards -->
            <div class="grid md:grid-cols-2 gap-6 mt-8">
              <div class="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                highContrast 
                  ? 'bg-[#2d2d2d] border-white/20 hover:border-white' 
                  : 'bg-[#f5f5f5] border-[#2d2d2d]/10 hover:border-[#7c9885]/30'
              }">
                <h3 class="text-lg font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Keyboard Shortcuts</h3>
                <p class="text-sm text-[#8a8a8a]">Press <kbd class="px-2 py-1 rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#1a1a1a] border border-[#2d2d2d]/20'}">⌘/</kbd> to view all</p>
              </div>

              <div class="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg ${
                highContrast 
                  ? 'bg-[#2d2d2d] border-white/20 hover:border-white' 
                  : 'bg-[#f5f5f5] border-[#2d2d2d]/10 hover:border-[#e8a598]/30'
              }">
                <h3 class="text-lg font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Accessibility</h3>
                <p class="text-sm text-[#8a8a8a]">Press <kbd class="px-2 py-1 rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#1a1a1a] border border-[#2d2d2d]/20'}">⌘⇧A</kbd> to customize</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <!-- Search Modal -->
      ${showSearch ? `
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 pt-20 modal-overlay">
          <div class="${highContrast ? 'bg-black border-2 border-white' : 'bg-[#fefefe] border border-[#2d2d2d]/10'} rounded-2xl max-w-2xl w-full mx-4 shadow-2xl">
            <div class="p-4">
              <input
                type="text"
                id="search-input"
                placeholder="Search for tools, features, or actions..."
                class="w-full px-4 py-3 bg-transparent border-0 focus:outline-none text-lg ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}"
                value="${this.state.searchQuery}"
              />
            </div>
            <div class="max-h-96 overflow-y-auto p-2">
              ${this.getFilteredNavItems().map((item, idx) => `
                <button 
                  data-nav-item="${item.id}"
                  class="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                    idx === this.state.focusedSearchIndex 
                      ? highContrast ? 'bg-[#2d2d2d]' : 'bg-[#f5f5f5]'
                      : 'hover:bg-[#f5f5f5]'
                  }"
                >
                  <span class="${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">${item.label}</span>
                  <kbd class="px-2 py-1 text-xs rounded ${highContrast ? 'bg-black text-white border border-white' : 'bg-white text-[#8a8a8a] border border-[#2d2d2d]/20'}">⌘${item.shortcut}</kbd>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Accessibility Modal -->
      ${showAccessibility ? `
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 modal-overlay">
          <div class="${
            highContrast ? 'bg-black border-2 border-white' : 'bg-[#fefefe] border border-[#2d2d2d]/10'
          } rounded-2xl max-w-2xl w-full shadow-2xl">
            <div class="p-6 flex items-center justify-between border-b ${highContrast ? 'border-white' : 'border-[#2d2d2d]/10'}">
              <h2 class="text-2xl font-medium ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" style="font-family: 'Tiempos Headline', Georgia, serif">
                Accessibility Settings
              </h2>
              <button data-action="close-modal" class="p-2 rounded-lg transition-all ${highContrast ? 'hover:bg-[#2d2d2d]' : 'hover:bg-[#f5f5f5]'}">
                <svg class="w-5 h-5 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            
            <div class="p-6 space-y-6">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-medium mb-1 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">High Contrast Mode</div>
                  <div class="text-sm text-[#8a8a8a]">Increases contrast for better visibility</div>
                </div>
                <button data-action="toggle-contrast" class="relative w-14 h-7 rounded-full transition-colors ${
                  highContrast ? 'bg-[#d4a574]' : 'bg-[#7c9885]'
                }">
                  <span class="absolute w-6 h-6 bg-white rounded-full top-0.5 transition-transform ${
                    highContrast ? 'translate-x-7 left-0.5' : 'left-0.5'
                  }"></span>
                </button>
              </div>

              <div>
                <label class="font-medium block mb-3 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Text Size</label>
                <div class="flex gap-3">
                  ${['small', 'medium', 'large'].map(size => `
                    <button
                      data-font-size="${size}"
                      class="flex-1 px-4 py-3 rounded-lg border-2 transition-all capitalize ${
                        this.state.fontSize === size
                          ? highContrast 
                            ? 'bg-[#d4a574] text-black border-[#d4a574]' 
                            : 'bg-[#7c9885] text-white border-[#7c9885]'
                          : highContrast 
                            ? 'border-white text-white hover:bg-[#2d2d2d]' 
                            : 'border-[#2d2d2d]/20 text-[#8a8a8a] hover:border-[#7c9885]/50'
                      }"
                    >${size}</button>
                  `).join('')}
                </div>
              </div>

              <div class="p-4 rounded-lg ${
                highContrast ? 'bg-[#2d2d2d] border border-white/20' : 'bg-[#f5f5f5] border border-[#2d2d2d]/10'
              }">
                <h3 class="font-medium mb-2 ${highContrast ? 'text-white' : 'text-[#1a1a1a]'}">Screen Reader Support</h3>
                <p class="text-sm text-[#8a8a8a]">Full WCAG 2.1 AA compliance with semantic HTML and ARIA labels</p>
              </div>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }
}

// Additional Utility Functions

// Debounce helper for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle helper for scroll/resize events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Animation utilities
const animations = {
  fadeIn: (element, duration = 300) => {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    setTimeout(() => element.style.opacity = '1', 10);
  },

  slideIn: (element, direction = 'up', duration = 300) => {
    const transforms = {
      up: 'translateY(20px)',
      down: 'translateY(-20px)',
      left: 'translateX(20px)',
      right: 'translateX(-20px)'
    };
    element.style.transform = transforms[direction];
    element.style.opacity = '0';
    element.style.transition = `all ${duration}ms ease-out`;
    setTimeout(() => {
      element.style.transform = 'translate(0)';
      element.style.opacity = '1';
    }, 10);
  },

  pulse: (element) => {
    element.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => element.style.animation = '', 500);
  }
};

// Enhanced Writing Assistant Module
class WritingAssistant {
  constructor() {
    this.text = '';
    this.suggestions = [];
    this.engagementScore = 0;
    this.voiceMatch = 0;
  }

  analyze(text) {
    this.text = text;
    this.calculateEngagementScore();
    this.calculateVoiceMatch();
    this.generateSuggestions();
    return {
      score: this.engagementScore,
      voiceMatch: this.voiceMatch,
      suggestions: this.suggestions
    };
  }

  calculateEngagementScore() {
    let score = 50;
    if (this.text.includes('?')) score += 10;
    if (this.text.match(/\d+/)) score += 8;
    if (this.text.includes('🧵') || this.text.includes('thread')) score += 12;
    if (this.text.match(/\n/g)?.length > 0) score += 5;
    if (this.text.toLowerCase().includes('tip') || this.text.toLowerCase().includes('hack')) score += 10;
    if (this.text.length > 100 && this.text.length < 250) score += 15;
    this.engagementScore = Math.min(score, 95);
  }

  calculateVoiceMatch() {
    let voice = 60;
    if (this.text.match(/[.!?]$/)) voice += 10;
    if (this.text.split(' ').length > 10) voice += 15;
    if (!this.text.match(/[A-Z]{3,}/)) voice += 10;
    this.voiceMatch = Math.min(voice, 92);
  }

  generateSuggestions() {
    this.suggestions = [];
    
    if (!this.text.includes('?') && this.text.length > 30) {
      this.suggestions.push({
        type: 'engagement',
        text: 'Add a question to boost engagement by 23%',
        action: 'Add "What do you think?" at the end'
      });
    }
    
    if (!this.text.match(/\d+/) && this.text.length > 50) {
      this.suggestions.push({
        type: 'specificity',
        text: 'Include specific numbers for 31% higher credibility',
        action: 'Try: "3 ways" or "increased by 50%"'
      });
    }
    
    if (this.text.length < 100) {
      this.suggestions.push({
        type: 'length',
        text: 'Posts between 100-250 characters get 2x engagement',
        action: 'Expand your idea with an example'
      });
    }
  }
}

// Analytics Dashboard Module
class AnalyticsDashboard {
  constructor() {
    this.metrics = {
      impressions: 127500,
      engagementRate: 4.8,
      clicks: 3247,
      shares: 892
    };
    this.timeRange = '30';
  }

  getMetrics() {
    return this.metrics;
  }

  setTimeRange(range) {
    this.timeRange = range;
    // In real app, would fetch new data
    return this.generateChartData(parseInt(range));
  }

  generateChartData(days) {
    return Array.from({ length: days }, (_, i) => ({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      impressions: Math.floor(Math.random() * 5000) + 2000,
      engagement: Math.floor(Math.random() * 500) + 100,
      clicks: Math.floor(Math.random() * 300) + 50,
    }));
  }
}

// Hook Generator Module
class HookGenerator {
  constructor() {
    this.templates = {
      question: [
        'What if {topic} could change everything?',
        'Why does nobody talk about {topic}?',
        'Are you making this {topic} mistake?',
        'What\'s the secret to {topic} that experts won\'t tell you?',
        'How would your life change if you mastered {topic}?'
      ],
      statistic: [
        '87% of people get {topic} wrong. Here\'s why:',
        'Only 3% know this about {topic}.',
        '{topic} increased my results by 312%. Here\'s how:',
        'The data on {topic} will shock you.',
        'Studies show {topic} is 5x more effective when you do this:'
      ],
      story: [
        'I spent 3 years struggling with {topic}. Then everything changed.',
        'They laughed at my {topic} approach. Now they\'re copying it.',
        'My {topic} journey went from zero to hero in 6 months.',
        'I failed at {topic} 17 times. Attempt #18 changed everything.',
        'Everyone said {topic} was impossible. I proved them wrong.'
      ]
    };
  }

  generate(topic, style = 'question') {
    const templates = this.templates[style] || this.templates.question;
    return templates.map((template, idx) => ({
      id: Date.now() + idx,
      text: template.replace('{topic}', topic),
      style,
      engagementScore: Math.floor(Math.random() * 30) + 70
    }));
  }
}

// Content Calendar Module
class ContentCalendar {
  constructor() {
    this.posts = [
      { id: 1, date: '2025-09-25', time: '09:00', content: 'Morning motivation post', type: 'thread', status: 'scheduled' },
      { id: 2, date: '2025-09-25', time: '14:00', content: 'Tips for growing on X', type: 'single', status: 'scheduled' },
      { id: 3, date: '2025-09-26', time: '10:00', content: 'AI writing tools review', type: 'thread', status: 'scheduled' }
    ];
  }

  getPosts() {
    return this.posts;
  }

  addPost(post) {
    this.posts.push({ ...post, id: Date.now() });
    return this.posts;
  }

  deletePost(id) {
    this.posts = this.posts.filter(p => p.id !== id);
    return this.posts;
  }

  updatePost(id, updates) {
    this.posts = this.posts.map(p => p.id === id ? { ...p, ...updates } : p);
    return this.posts;
  }
}

// Voice Training Module
class VoiceTraining {
  constructor() {
    this.profile = {
      formality: 50,
      humor: 50,
      technicality: 50,
      brevity: 50,
      emotion: 50
    };
  }

  analyze(samples) {
    const wordCount = samples.split(' ').length;
    const hasEmojis = /[\u{1F600}-\u{1F64F}]/u.test(samples);
    const hasQuestions = samples.includes('?');
    const avgWordLength = samples.split(' ').reduce((acc, word) => acc + word.length, 0) / wordCount;
    
    this.profile = {
      formality: avgWordLength > 6 ? 70 : 40,
      humor: hasEmojis ? 65 : 35,
      technicality: avgWordLength > 7 ? 75 : 45,
      brevity: wordCount < 50 ? 70 : 40,
      emotion: hasQuestions || hasEmojis ? 60 : 40
    };

    return this.profile;
  }

  updateProfile(updates) {
    this.profile = { ...this.profile, ...updates };
    return this.profile;
  }

  generatePreview(baseText) {
    const { formality, humor, technicality, brevity, emotion } = this.profile;
    
    if (formality > 70) {
      return "The fundamental principle underlying success on the X platform is predicated upon consistent engagement and authentic self-expression.";
    } else if (formality < 30) {
      return "Real talk: you'll crush it on X if you just show up every day and be yourself 💯";
    }
    
    if (humor > 70 && formality < 50) {
      return "Hot take: crushing it on X is basically like going to the gym. Show up consistently, don't be fake, and you'll get swole 💪😂";
    }
    
    if (technicality > 70) {
      return "Success metrics on X correlate directly with post frequency optimization and maintaining authentic user engagement patterns.";
    }
    
    if (brevity > 70) {
      return "X success = consistency + being real. That's it.";
    }
    
    return baseText;
  }
}

// Initialize modules
window.XWritersModules = {
  WritingAssistant,
  AnalyticsDashboard,
  HookGenerator,
  ContentCalendar,
  VoiceTraining,
  animations,
  debounce,
  throttle
};

// Initialize app when DOM is ready - SIMPLE VERSION FOR APP.HTML
document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  
  if (appContainer) {
    // Initialize the app immediately if container exists
    new XWritersPro();
  }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = XWritersPro;
}