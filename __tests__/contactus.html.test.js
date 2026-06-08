/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

let document;

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '..', 'contactus.html'), 'utf8');
  document = new DOMParser().parseFromString(html, 'text/html');
});

describe('contactus.html', () => {
  describe('Document metadata', () => {
    it('should have a DOCTYPE declaration', () => {
      const raw = fs.readFileSync(path.resolve(__dirname, '..', 'contactus.html'), 'utf8');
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

    it('should have a <title> of "Contact Us"', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toBe('Contact Us');
    });
  });

  describe('Stylesheet and favicon references', () => {
    it('should link to contactus.css', () => {
      const link = document.querySelector('link[rel="stylesheet"]');
      expect(link).not.toBeNull();
      expect(link.getAttribute('href')).toBe('contactus.css');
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
      expect(document.querySelector('.banner .navbar')).not.toBeNull();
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

    it('should link back to index.html (HOME)', () => {
      const links = document.querySelectorAll('.navbar ul li a');
      const hrefs = Array.from(links).map(a => a.getAttribute('href'));
      expect(hrefs).toContain('index.html');
    });

    it('should have a HOME link', () => {
      const links = document.querySelectorAll('.navbar ul li a');
      const texts = Array.from(links).map(a => a.textContent.trim());
      expect(texts).toContain('HOME');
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

    it('should have an <h1> heading saying CONTACT US', () => {
      const h1 = document.querySelector('.content h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toBe('CONTACT US');
    });

    it('should have a <p> paragraph with contact info text', () => {
      const p = document.querySelector('.content p');
      expect(p).not.toBeNull();
      expect(p.textContent).toContain('Contact Us');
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

    it('should have an E-MAIL button', () => {
      const texts = Array.from(buttons).map(b => b.textContent.trim());
      expect(texts).toContain('E-MAIL');
    });

    it('should have a PHONE NUMBER button', () => {
      const texts = Array.from(buttons).map(b => b.textContent.trim());
      expect(texts).toContain('PHONE NUMBER');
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
