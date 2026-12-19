// ============================================================
// (styles.jsx) All site styling lives here as a JavaScript string and is injected
// by <GlobalStyles /> (CSS-in-JS, no .css file needed).
// Change the colours in :root to restyle the whole site.
// ============================================================
const css = `
:root{
  --black:#050404; --soft:#12100d; --line:rgba(214,185,123,.28);
  --gold:#d6b97b; --gold-deep:#9c7a3c; --ivory:#f7f1e3; --paper:#f3ecdb; --ink:#1b150d;
  --serif:'Cormorant Garamond',Georgia,'Times New Roman',serif;
  --sans:'Jost','Segoe UI',system-ui,sans-serif;
  --max:1180px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--black);color:var(--ivory);font-family:var(--sans);font-weight:300;line-height:1.7;font-size:17px;overflow-x:hidden}
img,svg{max-width:100%}
a{color:inherit;text-decoration:none}
ul,ol{list-style:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.skip{position:absolute;left:-999px;top:8px;background:var(--gold);color:#000;padding:8px 14px;z-index:200}
.skip:focus{left:8px}
h1,h2,h3{font-family:var(--serif);font-weight:500;line-height:1.12;letter-spacing:.01em}
h1{font-size:clamp(2.6rem,6.2vw,5rem)}
h2{font-size:clamp(2rem,4vw,3.1rem)}
h3{font-size:1.5rem}
p+p{margin-top:1em}
.container{width:min(var(--max),100% - 40px);margin-inline:auto}
.narrow{width:min(820px,100% - 40px)}
.muted{opacity:.7}
.lead{font-size:1.15rem;max-width:56ch;opacity:.88;margin-top:1rem}
.center{text-align:center}.center .lead{margin-inline:auto}
.center-link{text-align:center;margin-top:44px}

/* Buttons */
.btn{display:inline-block;padding:14px 30px;border:1px solid var(--gold);font-size:.95rem;letter-spacing:.06em;transition:background .25s,color .25s,transform .25s}
.btn-gold{background:var(--gold);color:#120d05}
.btn-gold:hover{background:#ecd29a;transform:translateY(-2px)}
.btn-line{color:var(--gold)}
.btn-line:hover{background:var(--gold);color:#120d05}
.light .btn-line,.btn-dark{color:var(--ink);border-color:var(--ink)}
.light .btn-line:hover,.btn-dark:hover{background:var(--ink);color:var(--ivory)}
.btn-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}

/* Header */
.header{position:fixed;inset:0 0 auto 0;z-index:100;transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.header.solid{background:rgba(5,4,4,.96);border-color:var(--line);backdrop-filter:blur(8px)}
.header-row{display:flex;align-items:center;justify-content:space-between;height:76px}
.brand{display:flex;align-items:center;gap:12px}
.brand-mark{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--gold);border-radius:50% 50% 0 0;font-family:var(--serif);color:var(--gold);font-size:1.1rem}
.brand-name{font-family:var(--serif);font-size:1.35rem;letter-spacing:.04em}
.brand-name.big{font-size:1.8rem;margin-bottom:12px}
.nav{display:flex;align-items:center;gap:28px;font-size:.95rem}
.nav a:not(.btn){position:relative;padding:6px 0}
.nav a:not(.btn)::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:0;background:var(--gold);transition:width .3s}
.nav a:not(.btn):hover::after,.nav a.active::after{width:100%}
.nav-cta{padding:10px 22px}
.burger{display:none;width:44px;height:44px;flex-direction:column;justify-content:center;align-items:center;gap:6px}
.burger span{width:24px;height:1.5px;background:var(--gold);transition:transform .3s,opacity .3s}
.burger[aria-expanded="true"] span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}
.burger[aria-expanded="true"] span:nth-child(2){opacity:0}
.burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}

/* Hero */
.hero{min-height:100svh;display:flex;align-items:center;padding:120px 0 70px;background:radial-gradient(ellipse at 75% 40%,rgba(214,185,123,.12),transparent 60%),var(--black)}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center}
.kicker{color:var(--gold);letter-spacing:.14em;font-size:.9rem;margin-bottom:18px}
.hero-note{margin-top:28px;opacity:.8}.hero-note a{color:var(--gold)}
.hero-arches{position:relative;height:min(78vh,640px)}
.arch{border:1px solid var(--gold);border-radius:999px 999px 0 0;padding:10px}
.arch-in{width:100%;height:100%;border-radius:999px 999px 0 0;overflow:hidden}
.arch-lg{position:absolute;right:0;top:0;width:72%;height:100%}
.arch-xs{position:absolute;left:0;bottom:0;width:42%;height:46%;background:var(--black)}
.arch-sm{height:380px;max-width:300px;margin-left:auto;width:100%}

/* Sections */
.section{padding:clamp(64px,9vw,120px) 0}
.light{background:var(--paper);color:var(--ink)}
.head{margin-bottom:clamp(36px,5vw,64px)}
.head h2{max-width:20ch}.head.center h2{margin-inline:auto}
.two-col{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(30px,6vw,90px);align-items:start}
.intro{border-top:1px solid var(--line)}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}

/* Service cards */
.svc{display:block;transition:transform .3s}
.svc:hover{transform:translateY(-6px)}
.svc-art{aspect-ratio:4/5;border-radius:999px 999px 0 0;overflow:hidden;margin-bottom:20px;border:1px solid var(--gold-deep)}
.svc p{margin-top:8px;font-size:.98rem}
.more{display:inline-block;margin-top:12px;color:var(--gold-deep);border-bottom:1px solid currentColor}

.why h3{color:var(--gold);margin-bottom:10px;padding-top:18px;border-top:1px solid var(--line)}
.dark-text.why h3{color:var(--gold-deep);border-color:var(--gold-deep)}

/* Featured */
.feat{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:260px;gap:16px}
.feat-item{position:relative;overflow:hidden;color:var(--ivory)}
.feat-item.big{grid-column:span 2;grid-row:span 2}
.feat-item>svg,.feat-item>img{position:absolute;inset:0;width:100%;height:100%;transition:transform .8s}
.feat-item:hover>svg{transform:scale(1.05)}
.feat-text{position:absolute;inset:auto 0 0 0;padding:22px;background:linear-gradient(transparent,rgba(0,0,0,.85))}
.feat-text span{color:var(--gold);font-size:.85rem}
.feat-text h3{font-size:1.35rem}.feat-text p{font-size:.9rem;opacity:.85;line-height:1.5}
.feat-item:not(.big) .feat-text p{display:none}

/* Gallery */
.mosaic{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:200px;gap:12px}
.mosaic-item{overflow:hidden;display:block}
.mosaic-item.m0{grid-column:span 2;grid-row:span 2}
.mosaic-item.m3{grid-column:span 2}
.mosaic-item svg{width:100%;height:100%;transition:transform .6s}
.mosaic-item:hover svg{transform:scale(1.06)}
.filters{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:34px}
.filters button{padding:9px 22px;border:1px solid var(--line);transition:.25s}
.filters button:hover,.filters button.on{background:var(--gold);color:#120d05;border-color:var(--gold)}
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.g-item{position:relative;aspect-ratio:4/5;overflow:hidden;text-align:left}
.g-item svg,.g-item img{width:100%;height:100%;transition:transform .6s}
.g-item:hover svg,.g-item:hover img{transform:scale(1.06)}
.g-item span{position:absolute;left:0;right:0;bottom:0;padding:30px 16px 14px;background:linear-gradient(transparent,rgba(0,0,0,.8));font-family:var(--serif);font-size:1.2rem}
.lightbox{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:20px}
.lightbox figure{width:min(520px,80vw);text-align:center}
.lb-art{aspect-ratio:4/5;max-height:76vh;margin:auto;border:1px solid var(--line);overflow:hidden}
.lightbox figcaption{margin-top:14px;font-family:var(--serif);font-size:1.3rem}
.lb-btn{position:absolute;font-size:2.6rem;line-height:1;color:var(--gold);width:56px;height:56px}
.lb-close{top:14px;right:14px}.lb-prev{left:10px;top:50%}.lb-next{right:10px;top:50%}

/* Process */
.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:24px;counter-reset:s}
.steps li{counter-increment:s;border-top:1px solid var(--gold-deep);padding-top:16px}
.steps li::before{content:counter(s);display:block;font-family:var(--serif);font-size:2.4rem;color:var(--gold-deep);line-height:1}
.steps h3{margin:10px 0 6px;font-size:1.35rem}
.steps p{font-size:.95rem}

/* Testimonials */
.quote{padding:32px;border:1px solid var(--line)}
.quote blockquote{font-family:var(--serif);font-size:1.45rem;line-height:1.4;margin-bottom:20px}
.quote figcaption{font-size:.95rem}

/* FAQ */
.faq-item{border-bottom:1px solid var(--gold-deep)}
.faq-item button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;text-align:left;padding:22px 0;font-family:var(--serif);font-size:1.4rem}
.plus{position:relative;flex:none;width:16px;height:16px}
.plus::before,.plus::after{content:"";position:absolute;background:currentColor;transition:transform .3s}
.plus::before{left:0;right:0;top:7px;height:1.5px}
.plus::after{top:0;bottom:0;left:7px;width:1.5px}
.faq-item.open .plus::after{transform:scaleY(0)}
.faq-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s}
.faq-panel p{overflow:hidden}
.faq-item.open .faq-panel{grid-template-rows:1fr}
.faq-item.open .faq-panel p{padding-bottom:22px}

/* Form */
.inquiry{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,6vw,80px)}
.inquiry a{color:var(--gold)}
.form{padding:clamp(22px,4vw,40px);border:1px solid var(--line);background:var(--soft)}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
.field{display:flex;flex-direction:column;gap:6px}
.field label{font-size:.9rem;color:var(--gold)}
.field input,.field select,.field textarea{width:100%;padding:12px 14px;background:#000;color:var(--ivory);border:1px solid var(--line);font:inherit;border-radius:0}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--gold);outline:none}
.has-error input{border-color:#e07b6a}
.error{color:#f0a090;font-size:.85rem}
.notice{padding:14px;margin-bottom:18px;border:1px solid var(--gold);font-size:.95rem}
.form .btn{margin-top:20px}

/* Inner pages */
.page-hero{padding:150px 0 70px;background:radial-gradient(ellipse at 80% 30%,rgba(214,185,123,.12),transparent 60%),var(--black);border-bottom:1px solid var(--line)}
.page-hero-grid{display:grid;grid-template-columns:1.3fr .7fr;gap:40px;align-items:end}
.crumb{color:var(--gold);font-size:.9rem;margin-bottom:14px}
.story-art{aspect-ratio:4/5;max-width:440px;width:100%;overflow:hidden;border-radius:999px 999px 0 0;border:1px solid var(--gold-deep)}
.story-art svg{width:100%;height:100%}
.offer h3{color:var(--gold-deep);margin-bottom:8px;padding-top:16px;border-top:1px solid var(--gold-deep)}
.rows{display:grid;gap:70px}
.row{display:grid;grid-template-columns:.8fr 1.2fr;gap:50px;align-items:center}
.row.rev{grid-template-columns:1.2fr .8fr}.row.rev .row-art{order:2}
.row-art{aspect-ratio:4/3;overflow:hidden;border:1px solid var(--line)}
.row-art svg{width:100%;height:100%}
.row h3{font-size:2rem;margin-bottom:10px}
.ticks{margin:18px 0 26px}
.ticks li{padding-left:22px;position:relative}
.ticks li::before{content:"";position:absolute;left:0;top:.75em;width:10px;height:1px;background:var(--gold)}
.port-card .port-art{aspect-ratio:4/3;overflow:hidden;margin-bottom:16px;border:1px solid var(--line)}
.port-art svg{width:100%;height:100%}
.tag{color:var(--gold);font-size:.9rem}
.contact-cards h3{color:var(--gold);margin-bottom:6px}
.map{margin-top:50px}
.map iframe{width:100%;height:420px;border:1px solid var(--line);filter:grayscale(.4) contrast(1.05)}
.nf{padding-top:200px;text-align:left}

/* Footer */
.footer{border-top:1px solid var(--line);padding-top:70px;background:#000}
.footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.3fr;gap:40px}
.footer h3{font-size:1.3rem;color:var(--gold);margin-bottom:14px}
.footer li{margin-bottom:6px}.footer a:hover{color:var(--gold)}
.footer address{font-style:normal}
.social{display:flex;gap:18px;margin-top:18px;color:var(--gold)}
.footer-base{margin-top:50px;padding:22px 0;border-top:1px solid var(--line);font-size:.9rem;opacity:.7}

/* WhatsApp */
.wa-float{position:fixed;right:18px;bottom:18px;z-index:150;width:58px;height:58px;border-radius:50%;background:#25d366;color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:transform .25s}
.wa-float:hover{transform:scale(1.08)}




/* ============================================================
   REAL IMAGE SUPPORT - ALL WEBSITE SECTIONS
============================================================ */

/* Common image styling */
.story-art img,
.svc-art img,
.feat-item img,
.mosaic-item img,
.g-item img,
.row-art img,
.port-art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* About page */
.story-art img {
  min-height: 100%;
}

/* Service cards */
.svc-art img {
  transition: transform .6s;
}

.svc:hover .svc-art img {
  transform: scale(1.05);
}

/* Homepage featured events */
.feat-item img {
  position: absolute;
  inset: 0;
  transition: transform .8s;
}

.feat-item:hover img {
  transform: scale(1.05);
}

/* Gallery */
.mosaic-item img {
  transition: transform .6s;
}

.mosaic-item:hover img {
  transform: scale(1.06);
}

/* Service detail pages */
.row-art img {
  transition: transform .6s;
}

/* Portfolio */
.port-card .port-art img {
  transition: transform .6s;
}

.port-card:hover .port-art img {
  transform: scale(1.04);
}

/* Lightbox */
.lb-art img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Responsive image sizing */
@media (max-width: 860px) {
  .story-art {
    max-width: 100%;
  }

  .row-art {
    width: 100%;
  }
}

@media (max-width: 560px) {
  .story-art {
    aspect-ratio: 4 / 3;
    border-radius: 150px 150px 0 0;
  }
}



/* Homepage hero image improvements */
.hero-arches .arch-in img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-arches .arch-lg img {
  object-position: center;
}

.hero-arches .arch-xs img {
  object-position: center;
}
/* Responsive */
@media (max-width:1020px){
  .grid-4{grid-template-columns:repeat(2,1fr)}
  .steps{grid-template-columns:repeat(2,1fr)}
  .feat{grid-template-columns:repeat(2,1fr)}
  .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:860px){
  .burger{display:flex}
  .nav{position:fixed;inset:76px 0 auto 0;flex-direction:column;align-items:flex-start;gap:0;padding:12px 20px 28px;background:rgba(5,4,4,.98);border-bottom:1px solid var(--line);transform:translateY(-130%);transition:transform .35s;max-height:calc(100svh - 76px);overflow:auto}
  .nav.open{transform:none}
  .nav a:not(.btn){width:100%;padding:14px 0;border-bottom:1px solid var(--line);font-size:1.1rem}
  .nav-cta{margin-top:18px}
  .hero-grid,.two-col,.inquiry,.page-hero-grid,.row,.row.rev{grid-template-columns:1fr}
  .row.rev .row-art{order:0}
  .hero-arches{height:420px;order:-1}
  .hero{padding-top:100px}
  .arch-sm{display:none}
  .grid-3{grid-template-columns:1fr}
  .mosaic{grid-template-columns:repeat(2,1fr);grid-auto-rows:170px}
  .mosaic-item.m3{grid-column:span 2}
}
@media (max-width:560px){
  body{font-size:16px}
  .grid-4,.steps,.footer-grid,.form-grid{grid-template-columns:1fr}
  .feat{grid-template-columns:1fr;grid-auto-rows:240px}
  .feat-item.big{grid-column:auto;grid-row:span 2}
  .brand-name{font-size:1.15rem}
  .lb-prev{left:0}.lb-next{right:0}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *{transition:none!important;animation:none!important}
}
`;

export default function GlobalStyles() {
  return <style>{css}</style>;
}
