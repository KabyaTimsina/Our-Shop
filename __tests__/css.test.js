const fs = require('fs');
const path = require('path');

function readCSS(filename) {
  return fs.readFileSync(path.resolve(__dirname, '..', filename), 'utf8');
}

describe('style.css', () => {
  let css;
  beforeAll(() => {
    css = readCSS('style.css');
  });

  it('should exist and be non-empty', () => {
    expect(css.length).toBeGreaterThan(0);
  });

  it('should apply a universal reset (* selector)', () => {
    expect(css).toMatch(/\*\s*\{[^}]*margin\s*:\s*0/);
    expect(css).toMatch(/\*\s*\{[^}]*padding\s*:\s*0/);
  });

  it('should set font-family to sans-serif in the universal reset', () => {
    expect(css).toMatch(/\*\s*\{[^}]*font-family\s*:\s*sans-serif/);
  });

  it('should define .banner with full viewport height', () => {
    expect(css).toMatch(/\.banner\s*\{[^}]*height\s*:\s*100vh/);
  });

  it('should reference background.jpg in .banner', () => {
    expect(css).toMatch(/\.banner\s*\{[^}]*url\(background\.jpg\)/);
  });

  it('should define .navbar as a flex container', () => {
    expect(css).toMatch(/\.navbar\s*\{[^}]*display\s*:\s*flex/);
  });

  it('should vertically center navbar items', () => {
    expect(css).toMatch(/\.navbar\s*\{[^}]*align-items\s*:\s*center/);
  });

  it('should distribute navbar items with space-between', () => {
    expect(css).toMatch(/\.navbar\s*\{[^}]*justify-content\s*:\s*space-between/);
  });

  it('should set .logo width to 120px', () => {
    expect(css).toMatch(/\.logo\s*\{[^}]*width\s*:\s*120px/);
  });

  it('should style nav links with white color', () => {
    expect(css).toMatch(/\.navbar ul li a\s*\{[^}]*color\s*:\s*#fff/);
  });

  it('should remove text-decoration from nav links', () => {
    expect(css).toMatch(/\.navbar ul li a\s*\{[^}]*text-decoration\s*:\s*none/);
  });

  it('should use the brand color #009688 for the underline pseudo-element', () => {
    expect(css).toMatch(/\.navbar ul li::after\s*\{[^}]*background\s*:\s*#009688/);
  });

  it('should center .content text', () => {
    expect(css).toMatch(/\.content\s*\{[^}]*text-align\s*:\s*center/);
  });

  it('should set .content h1 font-size to 70px', () => {
    expect(css).toMatch(/\.content h1\s*\{[^}]*font-size\s*:\s*70px/);
  });

  it('should style buttons with width 200px and border-radius 25px', () => {
    expect(css).toMatch(/button\s*\{[^}]*width\s*:\s*200px/);
    expect(css).toMatch(/button\s*\{[^}]*border-radius\s*:\s*25px/);
  });

  it('should set button border color to #009688', () => {
    expect(css).toMatch(/button\s*\{[^}]*border\s*:\s*2px solid #009688/);
  });

  it('should give buttons a transparent background', () => {
    expect(css).toMatch(/button\s*\{[^}]*background\s*:\s*transparent/);
  });

  it('should style the span hover-fill element with brand color', () => {
    expect(css).toMatch(/span\s*\{[^}]*background\s*:\s*#009688/);
  });

  it('should expand span width to 100% on button hover', () => {
    expect(css).toMatch(/button:hover span\s*\{[^}]*width\s*:\s*100%/);
  });
});

describe('contactus.css', () => {
  let css;
  beforeAll(() => {
    css = readCSS('contactus.css');
  });

  it('should exist and be non-empty', () => {
    expect(css.length).toBeGreaterThan(0);
  });

  it('should reference contactbackground.jpg in .banner', () => {
    expect(css).toMatch(/\.banner\s*\{[^}]*url\(contactbackground\.jpg\)/);
  });

  it('should define .banner with full viewport height', () => {
    expect(css).toMatch(/\.banner\s*\{[^}]*height\s*:\s*100vh/);
  });

  it('should define .navbar as a flex container', () => {
    expect(css).toMatch(/\.navbar\s*\{[^}]*display\s*:\s*flex/);
  });

  it('should set .logo width to 120px', () => {
    expect(css).toMatch(/\.logo\s*\{[^}]*width\s*:\s*120px/);
  });

  it('should style nav links with white color', () => {
    expect(css).toMatch(/\.navbar ul li a\s*\{[^}]*color\s*:\s*#fff/);
  });

  it('should center .content text', () => {
    expect(css).toMatch(/\.content\s*\{[^}]*text-align\s*:\s*center/);
  });

  it('should style buttons with width 200px', () => {
    expect(css).toMatch(/button\s*\{[^}]*width\s*:\s*200px/);
  });

  it('should set button border color to #009688', () => {
    expect(css).toMatch(/button\s*\{[^}]*border\s*:\s*2px solid #009688/);
  });

  it('should give buttons a transparent background', () => {
    expect(css).toMatch(/button\s*\{[^}]*background\s*:\s*transparent/);
  });
});

describe('Cross-page consistency', () => {
  let styleCss, contactCss;
  beforeAll(() => {
    styleCss = readCSS('style.css');
    contactCss = readCSS('contactus.css');
  });

  it('should use the same brand color #009688 in both stylesheets', () => {
    expect(styleCss).toContain('#009688');
    expect(contactCss).toContain('#009688');
  });

  it('should set the same .logo width in both stylesheets', () => {
    const logoWidth = /\.logo\s*\{[^}]*width\s*:\s*(\d+px)/;
    const styleMatch = styleCss.match(logoWidth);
    const contactMatch = contactCss.match(logoWidth);
    expect(styleMatch).not.toBeNull();
    expect(contactMatch).not.toBeNull();
    expect(styleMatch[1]).toBe(contactMatch[1]);
  });

  it('should use the same button border-radius in both stylesheets', () => {
    const btnRadius = /button\s*\{[^}]*border-radius\s*:\s*(\d+px)/;
    const styleMatch = styleCss.match(btnRadius);
    const contactMatch = contactCss.match(btnRadius);
    expect(styleMatch).not.toBeNull();
    expect(contactMatch).not.toBeNull();
    expect(styleMatch[1]).toBe(contactMatch[1]);
  });
});
