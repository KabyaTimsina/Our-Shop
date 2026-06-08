/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

let document;

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
  document = new DOMParser().parseFromString(html, 'text/html');
});

describe('index.html', () => {
  describe('Document metadata', () => {
    it('should have a DOCTYPE declaration', () => {
      const raw = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
      expect(raw.trim().toLowerCase().startsWith('<!doctype html>')).toBe(true);
    });

    it('should set the lang attribute on <html>', () => {
      expect(document.documentElement.getAttribute('lang')).toBe('en');
    });

    it('should include a charset meta tag set to UTF-8', () => {
      const charset = document.querySelector('meta[charset]');
      expect(charset).not.toBeNull();
      expect(charset.getAttribute('charset')).toBe('UTF-8');
    });

    it('should include a viewport meta tag', () => {
      const viewport = document.querySelector('meta[name="viewport"]');
      expect(viewport).not.toBeNull();
      expect(viewport.getAttribute('content')).toContain('width=device-width');
    });

    it('should have a <title> element', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toBe('TITLE');
    });
  });

  describe('Stylesheet and favicon references', () => {
    it('should link to style.css', () => {
      const link = document.querySelector('link[rel="stylesheet"]');
      expect(link).not.toBeNull();
      expect(link.getAttribute('href')).toBe('style.css');
    });

    it('should include a favicon link to logo.png', () => {
      const icon = document.querySelector('link[rel="shortcut icon"]');
      expect(icon).not.toBeNull();
      expect(icon.getAttribute('href')).toBe('logo.png');
    });
  });

  describe('Banner section', () => {
    it('should contain a .banner wrapper', () => {
      expect(document.querySelector('.banner')).not.toBeNull();
    });
  });

  describe('Navbar', () => {
    it('should contain a .navbar element inside .banner', () => {
      const navbar = document.querySelector('.banner .navbar');
      expect(navbar).not.toBeNull();
    });

    it('should display the logo image', () => {
      const logo = document.querySelector('.navbar img.logo');
      expect(logo).not.toBeNull();
      expect(logo.getAttribute('src')).toBe('logo.png');
    });

    it('should have a navigation list with two items', () => {
      const items = document.querySelectorAll('.navbar ul li');
      expect(items.length).toBe(2);
    });

    it('should link to contactus.html', () => {
      const links = document.querySelectorAll('.navbar ul li a');
      const hrefs = Array.from(links).map(a => a.getAttribute('href'));
      expect(hrefs).toContain('contactus.html');
    });

    it('should have a CONTACT US link', () => {
      const links = document.querySelectorAll('.navbar ul li a');
      const texts = Array.from(links).map(a => a.textContent.trim());
      expect(texts).toContain('CONTACT US');
    });

    it('should have an ABOUT US link', () => {
      const links = document.querySelectorAll('.navbar ul li a');
      const texts = Array.from(links).map(a => a.textContent.trim());
      expect(texts).toContain('ABOUT US');
    });
  });

  describe('Content section', () => {
    it('should contain a .content element inside .banner', () => {
      expect(document.querySelector('.banner .content')).not.toBeNull();
    });

    it('should have an <h1> heading', () => {
      const h1 = document.querySelector('.content h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toBe('HEADER');
    });

    it('should have a <p> paragraph', () => {
      const p = document.querySelector('.content p');
      expect(p).not.toBeNull();
      expect(p.textContent.length).toBeGreaterThan(0);
    });
  });

  describe('Action buttons', () => {
    let buttons;
    beforeAll(() => {
      buttons = document.querySelectorAll('.content button');
    });

    it('should render exactly two buttons', () => {
      expect(buttons.length).toBe(2);
    });

    it('should have a BUY ITEMS button', () => {
      const texts = Array.from(buttons).map(b => b.textContent.trim());
      expect(texts).toContain('BUY ITEMS');
    });

    it('should have a SELL ITEMS button', () => {
      const texts = Array.from(buttons).map(b => b.textContent.trim());
      expect(texts).toContain('SELL ITEMS');
    });

    it('should set type="button" on every button', () => {
      buttons.forEach(btn => {
        expect(btn.getAttribute('type')).toBe('button');
      });
    });

    it('should include a <span> inside each button for the hover effect', () => {
      buttons.forEach(btn => {
        expect(btn.querySelector('span')).not.toBeNull();
      });
    });
  });
});
