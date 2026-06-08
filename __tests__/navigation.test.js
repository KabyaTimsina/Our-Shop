/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

function loadPage(filename) {
  const html = fs.readFileSync(path.resolve(__dirname, '..', filename), 'utf8');
  return new DOMParser().parseFromString(html, 'text/html');
}

describe('Cross-page navigation', () => {
  let indexDoc, contactDoc;

  beforeAll(() => {
    indexDoc = loadPage('index.html');
    contactDoc = loadPage('contactus.html');
  });

  it('should link from index to contactus', () => {
    const hrefs = Array.from(indexDoc.querySelectorAll('a')).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('contactus.html');
  });

  it('should link from contactus back to index', () => {
    const hrefs = Array.from(contactDoc.querySelectorAll('a')).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('index.html');
  });

  it('should have an ABOUT US link on both pages', () => {
    const indexTexts = Array.from(indexDoc.querySelectorAll('a')).map(a => a.textContent.trim());
    const contactTexts = Array.from(contactDoc.querySelectorAll('a')).map(a => a.textContent.trim());
    expect(indexTexts).toContain('ABOUT US');
    expect(contactTexts).toContain('ABOUT US');
  });

  it('should use the same logo image on both pages', () => {
    const indexLogo = indexDoc.querySelector('.logo');
    const contactLogo = contactDoc.querySelector('.logo');
    expect(indexLogo).not.toBeNull();
    expect(contactLogo).not.toBeNull();
    expect(indexLogo.getAttribute('src')).toBe(contactLogo.getAttribute('src'));
  });

  it('should reference existing stylesheet files', () => {
    const indexCSS = indexDoc.querySelector('link[rel="stylesheet"]').getAttribute('href');
    const contactCSS = contactDoc.querySelector('link[rel="stylesheet"]').getAttribute('href');
    expect(fs.existsSync(path.resolve(__dirname, '..', indexCSS))).toBe(true);
    expect(fs.existsSync(path.resolve(__dirname, '..', contactCSS))).toBe(true);
  });

  it('should reference existing favicon files', () => {
    const indexIcon = indexDoc.querySelector('link[rel="shortcut icon"]').getAttribute('href');
    const contactIcon = contactDoc.querySelector('link[rel="shortcut icon"]').getAttribute('href');
    expect(fs.existsSync(path.resolve(__dirname, '..', indexIcon))).toBe(true);
    expect(fs.existsSync(path.resolve(__dirname, '..', contactIcon))).toBe(true);
  });

  it('should have consistent navbar structure on both pages', () => {
    const indexNavItems = indexDoc.querySelectorAll('.navbar ul li');
    const contactNavItems = contactDoc.querySelectorAll('.navbar ul li');
    expect(indexNavItems.length).toBe(contactNavItems.length);
  });
});
