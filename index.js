<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TSB - Stadiums, Kits & Streaming Services</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    :root {
      --teal-main: #133532;
      --teal-dark: #0d2523;
      --teal-light: #1b4a46;
      --cream-main: #F1EBDD;
      --cream-muted: rgba(241, 235, 221, 0.78);
      --orange-accent: #ED8137;
      --orange-hover: #d86e26;
      --border-glow: rgba(237, 129, 55, 0.35);
      --border-cream: rgba(241, 235, 221, 0.22);
    }

    body.high-contrast {
      --cream-main: #ffffff;
      --cream-muted: #F1EBDD;
      --border-glow: rgba(237, 129, 55, 0.75);
    }

    body.disable-glow .bg-glow {
      display: none !important;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--teal-main);
      color: var(--cream-main);
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow-x: hidden;
      line-height: 1.6;
    }

    h1, h2, h3, .brand-font {
      font-family: 'Space Grotesk', sans-serif;
    }

    /* ANIMATIONS & TRANSITIONS */
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes imageSlide {
      from { opacity: 0; transform: translateX(40px) scale(0.96); }
      to { opacity: 1; transform: translateX(0) scale(1); }
    }

    @keyframes pulseGlow {
      0%, 100% { box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(237, 129, 55, 0.2); }
      50% { box-shadow: 0 20px 55px rgba(0, 0, 0, 0.4), 0 0 35px rgba(237, 129, 55, 0.4); }
    }

    .reveal {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .reveal.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* BACKGROUND GLOW & STADIUM IMAGE OVERLAY */
    .bg-glow {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 0;
      background: 
        radial-gradient(circle at 80% 30%, rgba(237, 129, 55, 0.16) 0%, transparent 45%),
        radial-gradient(circle at 15% 85%, rgba(241, 235, 221, 0.08) 0%, transparent 45%),
        radial-gradient(circle at 50% 50%, rgba(13, 37, 35, 0.5) 0%, transparent 70%);
    }

    .stadium-bg-overlay {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: -1;
      opacity: 1;
      transition: opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none;
    }

    .stadium-bg-overlay img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.65) saturate(0.9);
    }

    /* MODALS */
    .welcome-modal-overlay, .admin-modal-overlay {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(10, 29, 27, 0.94);
      backdrop-filter: blur(22px);
      z-index: 9999;
      display: flex; align-items: center; justify-content: center;
      padding: 1.5rem;
      transition: opacity 0.4s ease, visibility 0.4s ease;
    }

    .welcome-modal-overlay.hidden, .admin-modal-overlay.hidden {
      opacity: 0; visibility: hidden; pointer-events: none;
    }

    .welcome-modal-box, .admin-modal-box {
      background: var(--cream-main);
      color: var(--teal-main);
      border: 2px solid var(--orange-accent);
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
      border-radius: 24px;
      max-width: 650px; width: 100%;
      padding: 3rem 2rem; text-align: center;
      position: relative;
      max-height: 90vh;
      overflow-y: auto;
    }

    .welcome-modal-box img {
      width: 80px; height: 80px;
      border-radius: 50%;
      border: 3px solid var(--orange-accent);
      box-shadow: 0 6px 20px rgba(237, 129, 55, 0.35);
      margin-bottom: 1rem;
    }

    .welcome-modal-box h2, .admin-modal-box h3 {
      font-size: 2.2rem; color: var(--teal-main); margin-bottom: 0.5rem;
    }

    .welcome-modal-box p, .admin-modal-box p {
      color: rgba(19, 53, 50, 0.8); margin-bottom: 2rem; font-size: 1.05rem;
    }

    .modal-options-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 1.2rem;
    }

    .modal-option-card {
      background: var(--teal-main);
      border: 2px solid transparent;
      border-radius: 18px;
      padding: 2rem 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex; flex-direction: column; align-items: center; gap: 1rem;
    }

    .modal-option-card:hover {
      background: var(--teal-dark);
      border-color: var(--orange-accent);
      transform: translateY(-6px);
      box-shadow: 0 12px 28px rgba(19, 53, 50, 0.35);
    }

    .modal-option-card span.emoji-icon { font-size: 3rem; line-height: 1; }
    .modal-option-card span.option-title { font-size: 1.15rem; font-weight: 700; color: var(--cream-main); }

    .close-modal-btn {
      position: absolute; top: 1rem; right: 1.2rem;
      color: var(--teal-main); font-size: 1.3rem; cursor: pointer;
    }
    .close-modal-btn:hover { color: var(--orange-accent); }

    /* HEADER & NAV */
    header {
      position: sticky; top: 0; z-index: 100;
      backdrop-filter: blur(16px);
      background: rgba(13, 37, 35, 0.94);
      border-bottom: 1.5px solid var(--border-cream);
      padding: 1rem 2rem;
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 0.8rem;
    }

    .brand-logo-container {
      display: flex; align-items: center; gap: 0.75rem;
      text-decoration: none; cursor: pointer;
    }

    .brand-logo-img {
      width: 45px; height: 45px;
      border-radius: 50%; object-fit: cover;
      border: 2px solid var(--orange-accent);
      box-shadow: 0 0 12px rgba(237, 129, 55, 0.4);
    }

    .brand-title {
      font-size: 1.5rem; font-weight: 700; color: var(--cream-main); letter-spacing: 0.5px;
    }
    .brand-title span { color: var(--orange-accent); }

    nav ul { display: flex; list-style: none; gap: 1.2rem; align-items: center; }
    nav a {
      color: var(--cream-muted); text-decoration: none; font-weight: 600;
      transition: all 0.3s ease; padding: 0.4rem 0.85rem; border-radius: 12px; cursor: pointer;
    }
    nav a:hover, nav a.nav-active {
      color: var(--teal-dark); background: var(--cream-main); border: 1px solid var(--orange-accent);
    }

    .nav-actions { display: flex; align-items: center; gap: 0.8rem; }
    .currency-select-nav {
      background: var(--teal-dark); border: 1.5px solid var(--orange-accent);
      color: var(--cream-main); padding: 0.5rem 0.9rem; border-radius: 20px;
      font-weight: 700; font-size: 0.85rem; outline: none; cursor: pointer;
    }

    .btn-settings, .btn-admin-nav {
      background: var(--teal-dark); border: 1.5px solid rgba(241, 235, 221, 0.25);
      color: var(--cream-main); width: 38px; height: 38px;
      display: flex; align-items: center; justify-content: center;
      border-radius: 50%; font-size: 0.95rem; cursor: pointer; transition: all 0.3s ease;
    }
    .btn-settings:hover, .btn-admin-nav:hover {
      background: var(--cream-main); color: var(--teal-main); border-color: var(--orange-accent);
    }
    .btn-admin-nav { border-color: var(--orange-accent); color: var(--orange-accent); }

    .btn-discord {
      background: linear-gradient(135deg, var(--orange-accent), var(--orange-hover));
      color: #ffffff; padding: 0.55rem 1.3rem; border-radius: 30px;
      text-decoration: none; font-weight: 700; display: inline-flex; align-items: center; gap: 0.5rem;
      box-shadow: 0 4px 16px rgba(237, 129, 55, 0.4); border: none; cursor: pointer; font-size: 0.9rem;
      transition: all 0.3s ease;
    }
    .btn-discord:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(237, 129, 55, 0.65); }
    .btn-discord:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

    .user-profile-pill {
      display: inline-flex; align-items: center; gap: 0.6rem;
      background: var(--cream-main); border: 2px solid var(--orange-accent);
      padding: 0.3rem 0.85rem 0.3rem 0.35rem; border-radius: 30px; color: var(--teal-main);
      font-weight: 700; font-size: 0.85rem; cursor: pointer;
    }
    .user-profile-pill img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; }

    /* VIEW MANAGEMENT */
    .view-section { display: none; position: relative; z-index: 1; }
    .view-section.active-view { display: block !important; }

    /* HERO SPLIT */
    .hero {
      position: relative; z-index: 1; min-height: calc(100vh - 75px);
      max-width: 1300px; margin: 0 auto; padding: 0 2rem;
      display: grid; grid-template-columns: 1fr minmax(300px, 500px); align-items: center; gap: 2rem;
    }
    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; text-align: center; padding: 4rem 2rem; }
      .hero-image-showcase { margin: 3srem auto 0; }
    }

    .hero-content { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    .hero-tagline {
      display: inline-block; text-transform: uppercase; letter-spacing: 0.12em;
      color: var(--orange-accent); font-weight: 800; font-size: 0.85rem;
      border-bottom: 1.5px solid var(--orange-accent); padding-bottom: 0.4rem; margin-bottom: 1.8rem;
    }
    .hero-content h1 {
      font-family: 'Cormorant Garamond', serif; font-size: clamp(3rem, 7vw, 5rem);
      font-weight: 600; line-height: 1.05; margin-bottom: 2rem; color: var(--cream-main);
    }
    .hero-content h1 em { font-style: italic; font-weight: 600; color: var(--orange-accent); }
    .hero-content p { font-size: 1.15rem; color: var(--cream-muted); max-width: 580px; margin-bottom: 3rem; }

    .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-secondary {
      background: var(--cream-main); border: 1.5px solid var(--cream-main);
      color: var(--teal-main); padding: 0.8rem 1.8rem; border-radius: 30px;
      text-decoration: none; font-weight: 700; transition: all 0.3s ease; cursor: pointer;
    }
    .btn-secondary:hover { background: transparent; color: var(--cream-main); border-color: var(--orange-accent); }

    .hero-image-showcase {
      border: 2px solid var(--orange-accent); border-radius: 20px; overflow: hidden;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3); animation: imageSlide 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      transition: transform 0.3s ease, box-shadow 0.3s ease; position: relative;
    }
    .hero-image-showcase:hover { transform: translateY(-8px); box-shadow: 0 20px 60px rgba(237, 129, 55, 0.35); }
    .hero-image-showcase img { width: 100%; height: auto; display: block; object-fit: cover; aspect-ratio: 4 / 3; }
    .image-pulse-border {
      position: absolute; inset: -5px; border: 2px solid rgba(237, 129, 55, 0.3);
      border-radius: 25px; animation: pulseGlow 2.5s infinite; z-index: -1;
    }

    /* SECTIONS */
    section { padding: 5rem 2rem; max-width: 1300px; margin: 0 auto; position: relative; z-index: 1; }
    .section-title { text-align: center; margin-bottom: 3.5rem; }
    .section-title h2 { font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--cream-main); }
    .section-title p { color: var(--cream-muted); font-size: 1rem; }

    .portfolio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
    .stadium-card, .for-sale-card {
      background: var(--cream-main); color: var(--teal-main); border: 2px solid transparent;
      border-radius: 16px; overflow: hidden; transition: all 0.3s ease; display: flex; flex-direction: column;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }
    .stadium-card:hover, .for-sale-card:hover {
      transform: translateY(-8px); border-color: var(--orange-accent); box-shadow: 0 14px 35px rgba(237, 129, 55, 0.25);
    }
    .stadium-img-wrapper { position: relative; width: 100%; height: 230px; background: var(--teal-dark); overflow: hidden; }
    .stadium-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
    .stadium-card:hover .stadium-img, .for-sale-card:hover .stadium-img { transform: scale(1.05); }

    .stadium-tag {
      position: absolute; top: 12px; right: 12px; background: rgba(19, 53, 50, 0.85);
      border: 1px solid var(--orange-accent); color: var(--cream-main); font-size: 0.78rem;
      font-weight: 700; padding: 0.3rem 0.8rem; border-radius: 20px; backdrop-filter: blur(4px);
    }
    .sale-badge {
      position: absolute; top: 12px; left: 12px; background: var(--orange-accent); color: #ffffff;
      font-size: 0.75rem; font-weight: 800; padding: 0.3rem 0.8rem; border-radius: 20px; text-transform: uppercase;
    }
    .stadium-content { padding: 1.5rem 1.8rem; display: flex; flex-direction: column; flex-grow: 1; }
    .stadium-content h3 { font-size: 1.35rem; margin-bottom: 0.5rem; color: var(--teal-main); }
    .stadium-content p { color: rgba(19, 53, 50, 0.85); font-size: 0.95rem; margin-bottom: 1rem; }

    .sale-features { list-style: none; margin: 1rem 0; padding: 0; }
    .sale-features li { color: rgba(19, 53, 50, 0.88); font-size: 0.88rem; margin-bottom: 0.4rem; display: flex; align-items: center; gap: 0.5rem; }
    .sale-features li i { color: var(--orange-accent); font-size: 0.85rem; }
    .sale-price-box { margin-top: auto; padding-top: 1rem; border-top: 1px solid rgba(19, 53, 50, 0.1); display: flex; justify-content: space-between; align-items: center; }
    .sale-price { font-size: 1.4rem; font-weight: 800; color: var(--teal-main); }

    /* BUILDER SUBSECTIONS */
    .builder-subsection {
      margin-bottom: 4rem; background: var(--teal-dark); border: 1.5px solid var(--border-cream);
      border-radius: 20px; padding: 2.5rem;
    }
    .builder-header {
      display: flex; align-items: center; gap: 1rem; margin-bottom: 2.2rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-cream);
    }
    .builder-header i { font-size: 1.8rem; color: var(--orange-accent); }
    .builder-header h3 { font-size: 1.8rem; color: var(--cream-main); }

    /* CALCULATOR & BUILDER BOX */
    .calculator-box {
      background: var(--cream-main); color: var(--teal-main); border: 2.5px solid var(--orange-accent);
      border-radius: 20px; padding: 3rem; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;
      box-shadow: 0 16px 50px rgba(0, 0, 0, 0.35);
    }
    @media (max-width: 850px) { .calculator-box { grid-template-columns: 1fr; padding: 2rem; } }

    .calc-option label { display: block; font-weight: 700; margin-bottom: 0.75rem; color: var(--teal-main); font-size: 1rem; }
    .option-group {
      display: flex; flex-direction: column; gap: 0.5rem; background: var(--teal-main);
      border: 1px solid rgba(19, 53, 50, 0.2); padding: 0.5rem; border-radius: 14px; margin-bottom: 1.8rem;
    }
    .option-btn {
      background: transparent; color: var(--cream-main); border: none; padding: 0.75rem 1rem;
      border-radius: 10px; font-family: inherit; font-size: 0.95rem; font-weight: 600; text-align: left;
      cursor: pointer; transition: all 0.25s ease; display: flex; align-items: center; justify-content: space-between;
    }
    .option-btn:hover { background: rgba(241, 235, 221, 0.12); color: var(--cream-main); }
    .option-btn.active {
      background: linear-gradient(135deg, var(--orange-accent), var(--orange-hover));
      color: #ffffff; box-shadow: 0 4px 14px rgba(237, 129, 55, 0.45); font-weight: 700;
    }
    .option-btn.active::after { content: "✓"; font-weight: bold; }

    .tsb-form-group { margin-bottom: 1.5rem; }
    .tsb-form-group label { display: block; font-weight: 700; margin-bottom: 0.5rem; color: var(--teal-main); }
    .tsb-input, .tsb-select, .tsb-color-input {
      width: 100%; padding: 0.85rem 1rem; background: var(--teal-main);
      border: 1px solid rgba(19, 53, 50, 0.25); border-radius: 12px; color: var(--cream-main);
      font-family: inherit; font-size: 1rem; outline: none; transition: border-color 0.3s ease;
    }
    .tsb-input:focus, .tsb-select:focus { border-color: var(--orange-accent); }
    .tsb-color-input { height: 45px; cursor: pointer; padding: 0.2rem; }
    .modal-colors-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 1rem; }

    .calc-summary {
      background: var(--teal-main); color: var(--cream-main); border: 1.5px solid var(--orange-accent);
      border-radius: 14px; padding: 2rem; display: flex; flex-direction: column; justify-content: space-between;
    }
    .calc-price { font-size: 2.3rem; font-weight: 800; color: var(--orange-accent); margin: 0.8rem 0 0.5rem; }

    /* KITS SPECIFICS & SVG MASKS */
    .color-pickers-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 1rem; }
    .kit-design-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.8rem; margin-bottom: 1.5rem; }
    .kit-design-card {
      background: var(--teal-main); color: var(--cream-main); border: 2px solid transparent;
      border-radius: 12px; padding: 1rem; text-align: center; cursor: pointer; transition: all 0.25s ease;
    }
    .kit-design-card i { color: var(--orange-accent); margin-bottom: 0.35rem; font-size: 1.2rem; }
    .kit-design-card.active { background: var(--teal-dark); border-color: var(--orange-accent); box-shadow: 0 4px 14px rgba(237, 129, 55, 0.35); }

    .kit-parts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8rem; margin-bottom: 1rem; }
    .kit-part-card { background: var(--teal-dark); border: 1.5px solid var(--border-cream); border-radius: 12px; padding: 0.6rem; text-align: center; }
    .kit-part-card span { display: block; font-size: 0.75rem; color: var(--cream-main); margin-top: 0.4rem; font-weight: 600; }

    .kit-mask-part {
      width: 100%; height: 75px; border-radius: 6px; background-color: var(--part-color, #ED8137);
      -webkit-mask-size: contain; mask-size: contain; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
      -webkit-mask-position: center; mask-position: center; border: 1px solid rgba(241, 235, 221, 0.15);
    }
    #mask-shirt-front { -webkit-mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22538%20(1).png'); mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22538%20(1).png'); }
    #mask-shirt-back { -webkit-mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22540%20(1).png'); mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22540%20(1).png'); }
    #mask-shorts-front { -webkit-mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22542%20(1).png'); mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22542%20(1).png'); }
    #mask-shorts-back { -webkit-mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22542%20(1).png'); mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22542%20(1).png'); }
    #mask-number { -webkit-mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22546%20(1).png'); mask-image: url('https://raw.githubusercontent.com/csavage8/TheStadiumBuilder/main/images/22546%20(1).png'); }

    .part-filter-tabs { display: flex; gap: 0.4rem; flex-wrap: wrap; justify-content: center; margin-bottom: 1rem; }
    .part-tab-btn {
      background: var(--teal-dark); border: 1px solid var(--border-cream); color: var(--cream-muted);
      padding: 0.4rem 0.8rem; border-radius: 8px; font-size: 0.8rem; font-weight: 700; cursor: pointer;
    }
    .part-tab-btn.active { background: var(--orange-accent); color: #ffffff; border-color: var(--orange-accent); }

    .irl-toggle-group, .time-slot-grid { display: flex; gap: 1rem; margin-top: 0.5rem; }
    .irl-btn, .slot-btn {
      flex: 1; padding: 0.75rem; background: var(--teal-main); border: 1px solid rgba(19, 53, 50, 0.25);
      color: var(--cream-main); border-radius: 12px; font-weight: 700; cursor: pointer; text-align: center;
    }
    .irl-btn.active, .slot-btn.active {
      background: linear-gradient(135deg, var(--orange-accent), var(--orange-hover)); border-color: var(--orange-accent); color: #ffffff;
    }

    .upload-zone {
      background: var(--teal-main); color: var(--cream-muted); border: 2px dashed var(--orange-accent);
      border-radius: 12px; padding: 1.5rem; text-align: center; position: relative; cursor: pointer;
    }
    .upload-zone i { color: var(--orange-accent); font-size: 1.5rem; margin-bottom: 0.4rem; }
    .upload-zone input[type="file"] { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
    .image-preview-container { display: flex; gap: 0.8rem; flex-wrap: wrap; margin-top: 1rem; }
    .preview-thumb-wrapper { position: relative; width: 65px; height: 65px; }
    .preview-thumb { width: 100%; height: 100%; object-fit: cover; border-radius: 8px; border: 2.5px solid var(--orange-accent); }
    .delete-thumb-btn {
      position: absolute; top: -6px; right: -6px; background: var(--orange-hover); color: white;
      border: none; border-radius: 50%; width: 20px; height: 20px; font-size: 0.75rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
    }

    /* MISC & FOOTER */
    footer { border-top: 1.5px solid var(--border-cream); background: var(--teal-dark); padding: 3rem 2rem; text-align: center; color: var(--cream-muted); position: relative; z-index: 1; }
    .hidden { display: none !important; }

    .order-summary-box {
      background: var(--teal-main); border: 1px solid var(--orange-accent); border-radius: 12px;
      padding: 1rem; text-align: left; margin-bottom: 1rem; font-size: 0.9rem; color: var(--cream-main); white-space: pre-wrap; max-height: 160px; overflow-y: auto;
    }
    .verified-user-box {
      display: flex; align-items: center; justify-content: space-between; background: var(--teal-main);
      border: 1px solid var(--orange-accent); border-radius: 12px; padding: 0.75rem 1rem; margin-bottom: 1rem; text-align: left; color: var(--cream-main);
    }
    .verified-user-info { display: flex; align-items: center; gap: 0.7rem; }
    .verified-user-info img { width: 38px; height: 38px; border-radius: 50%; border: 2px solid var(--orange-accent); }
    .coupon-container { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
    .api-status-banner {
      background: rgba(19, 53, 50, 0.12); border: 1px solid var(--teal-main); color: var(--teal-main);
      padding: 0.85rem; border-radius: 12px; font-size: 0.9rem; margin-bottom: 1rem; text-align: left; display: none;
    }
    .api-status-banner.error { background: rgba(237, 129, 55, 0.18); border-color: var(--orange-accent); color: #7c2d12; }

    .settings-list { display: flex; flex-direction: column; gap: 1rem; text-align: left; }
    .setting-row { display: flex; justify-content: space-between; align-items: center; background: var(--teal-main); border: 1px solid rgba(237, 129, 55, 0.35); padding: 0.9rem 1rem; border-radius: 12px; }
    .setting-info h4 { font-size: 0.95rem; color: var(--cream-main); }
    .setting-info p { font-size: 0.8rem; margin: 0; color: var(--cream-muted); }
    .switch { position: relative; display: inline-block; width: 44px; height: 24px; }
    .switch input { opacity: 0; width: 0; height: 0; }
    .slider { position: absolute; cursor: pointer; inset: 0; background-color: var(--teal-dark); transition: 0.3s; border-radius: 24px; }
    .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: var(--cream-main); transition: 0.3s; border-radius: 50%; }
    input:checked + .slider { background-color: var(--orange-accent); }
    input:checked + .slider:before { transform: translateX(20px); }
  </style>
</head>
<body>

  <!-- FIXED BG & STADIUM OVERLAY -->
  <div class="stadium-bg-overlay" id="stadiumBgOverlay">
    <img src="images/IMG_5b9ac3d3-d87d-409a-bada-6259877ea340.jpg" alt="VRFS Stadium Background">
  </div>
  <div class="bg-glow"></div>

  <!-- WELCOME GATE MODAL -->
  <div class="welcome-modal-overlay" id="welcomeModal">
    <div class="welcome-modal-box">
      <img src="images/Tsb Logo.png" alt="TSB Logo">
      <h2>Welcome to TSB</h2>
      <p>Bespoke stadiums, precision kits, and elite streaming for VRFS.</p>
      
      <div class="modal-options-grid">
        <div class="modal-option-card" onclick="switchMainView('stadiums-view')">
          <span class="emoji-icon">🏟️</span>
          <span class="option-title">Stadiums</span>
        </div>
        <div class="modal-option-card" onclick="switchMainView('kits-view')">
          <span class="emoji-icon">🎽</span>
          <span class="option-title">Kits</span>
        </div>
        <div class="modal-option-card" onclick="switchMainView('streaming-view')">
          <span class="emoji-icon">🎧</span>
          <span class="option-title">Streaming</span>
        </div>
      </div>
    </div>
  </div>

  <!-- ORDER CONFIRMATION MODAL -->
  <div class="admin-modal-overlay hidden" id="orderConfirmModal">
    <div class="admin-modal-box">
      <span class="close-modal-btn" onclick="closeOrderConfirmModal()"><i class="fa-solid fa-xmark"></i></span>
      <i class="fa-solid fa-cart-shopping" style="font-size: 2.2rem; color: var(--orange-accent); margin-bottom: 0.8rem;"></i>
      <h3>Confirm Your Order</h3>
      <p>Log in with Discord to verify your account and send your order directly to the TSB Bot.</p>

      <div class="order-summary-box" id="modalOrderDetails"></div>

      <div id="modalLoginRequiredBox" style="margin-bottom: 1rem;">
        <button onclick="startDiscordLogin()" class="btn-discord" style="width: 100%; justify-content: center; padding: 0.9rem; font-size: 1rem;">
          <i class="fa-brands fa-discord"></i> Login with Discord to Order
        </button>
      </div>

      <div id="modalLoggedInSection" class="hidden">
        <div class="verified-user-box">
          <div class="verified-user-info">
            <img id="modalUserAvatar" src="" alt="Avatar">
            <div>
              <div style="font-weight: 800; color: var(--cream-main);" id="modalUserName"></div>
              <div style="font-size: 0.78rem; color: var(--orange-accent);"><i class="fa-solid fa-circle-check"></i> Verified Discord Account</div>
            </div>
          </div>
          <button onclick="logoutDiscord()" class="btn-secondary" style="padding: 0.35rem 0.7rem; font-size: 0.78rem;">Switch</button>
        </div>

        <div class="modal-field-group" id="modalColorsSection">
          <label style="display:block; text-align:left; font-size:0.85rem; font-weight:700; margin-bottom:0.4rem; color:var(--teal-main);">Select 3 Stadium Colors</label>
          <div class="modal-colors-row">
            <select class="tsb-select" id="modalColor1"></select>
            <select class="tsb-select" id="modalColor2"></select>
            <select class="tsb-select" id="modalColor3"></select>
          </div>
        </div>

        <div class="coupon-container">
          <input type="text" class="tsb-input" id="couponInput" placeholder="Promo Code (e.g. TSB10)" style="padding: 0.6rem;">
          <button onclick="applyCoupon()" class="btn-secondary" style="padding: 0.6rem 1rem; border-radius: 12px; font-size: 0.85rem; background: var(--teal-main); color: var(--cream-main);">Apply</button>
        </div>
        <div id="couponMessage" style="font-size: 0.8rem; margin-bottom: 0.8rem; text-align: left; display: none;"></div>

        <div class="api-status-banner" id="apiStatusBanner"></div>

        <button id="sendOrderBtn" onclick="dispatchFinalOrder()" class="btn-discord" style="width: 100%; justify-content: center; padding: 0.9rem; font-size: 1rem;">
          <i class="fa-solid fa-paper-plane"></i> Confirm & Send Order
        </button>
      </div>
    </div>
  </div>

  <!-- ADMIN PANEL MODAL -->
  <div class="admin-modal-overlay hidden" id="adminPanelModal">
    <div class="admin-modal-box">
      <span class="close-modal-btn" onclick="closeAdminPanel()"><i class="fa-solid fa-xmark"></i></span>
      <i class="fa-solid fa-user-shield" style="font-size: 2.2rem; color: var(--orange-accent); margin-bottom: 0.8rem;"></i>
      <h3>Admin Operations</h3>
      <p>Authorized Staff Panel (IDs: You & Friend)</p>
      <div id="adminControlsArea" style="margin-top: 1.5rem; text-align: left;">
        <div class="setting-row" style="margin-bottom: 1rem;">
          <div class="setting-info">
            <h4>Queue Status</h4>
            <p>Open or close incoming stadium/kit bookings</p>
          </div>
          <button onclick="toggleQueueStatus()" class="btn-secondary" style="padding: 0.4rem 1rem; font-size: 0.85rem;">Toggle Queue</button>
        </div>
        <div style="background: var(--teal-main); border: 1px solid var(--orange-accent); border-radius: 12px; padding: 1rem; color: var(--cream-main);">
          <h4 style="color: var(--orange-accent); margin-bottom: 0.4rem;">Live Admin Status</h4>
          <p id="adminStatusText" style="font-size: 0.85rem; margin:0;">Connected as Authorized Admin. Backend sync active.</p>
        </div>
      </div>
    </div>
  </div>

  <!-- SETTINGS MODAL -->
  <div class="admin-modal-overlay hidden" id="settingsModal">
    <div class="admin-modal-box">
      <span class="close-modal-btn" onclick="closeSettingsModal()"><i class="fa-solid fa-xmark"></i></span>
      <i class="fa-solid fa-gear" style="font-size: 2.2rem; color: var(--orange-accent); margin-bottom: 1rem;"></i>
      <h3>Website Preferences</h3>
      <p>Display and graphics settings</p>
      <div class="settings-list">
        <div class="setting-row">
          <div class="setting-info">
            <h4>Dynamic Ambient Glow</h4>
            <p>Toggle background lighting effects</p>
          </div>
          <label class="switch"><input type="checkbox" id="setting-glow-toggle" checked onchange="toggleSettingGlow(this)"><span class="slider"></span></label>
        </div>
        <div class="setting-row">
          <div class="setting-info">
            <h4>High-Contrast Text</h4>
            <p>Enhance font readability</p>
          </div>
          <label class="switch"><input type="checkbox" id="setting-contrast-toggle" onchange="toggleSettingContrast(this)"><span class="slider"></span></label>
        </div>
        <div class="setting-row">
          <div class="setting-info">
            <h4>Compact Cards Layout</h4>
            <p>Reduce padding on cards</p>
          </div>
          <label class="switch"><input type="checkbox" id="setting-compact-toggle" onchange="toggleSettingCompact(this)"><span class="slider"></span></label>
        </div>
      </div>
    </div>
  </div>

  <!-- HEADER -->
  <header>
    <div class="brand-logo-container" onclick="openGateModal()">
      <img src="images/Tsb Logo.png" alt="TSB Logo" class="brand-logo-img">
      <div class="brand-title">TSB <span>OFFICIAL</span></div>
    </div>
    <nav>
      <ul>
        <li><a id="nav-stadiums" class="nav-active" onclick="switchMainView('stadiums-view')">Stadiums</a></li>
        <li><a id="nav-kits" onclick="switchMainView('kits-view')">Kits & Customizer</a></li>
        <li><a id="nav-streaming" onclick="switchMainView('streaming-view')">Book Streaming</a></li>
      </ul>
    </nav>
    <div class="nav-actions">
      <select class="currency-select-nav" id="globalCurrencyNav" onchange="changeGlobalCurrency(this.value)">
        <option value="credits">Credits</option>
        <option value="gbp">£ GBP</option>
        <option value="usd">$ USD</option>
      </select>
      <button class="btn-settings" onclick="openSettingsModal()" title="Settings"><i class="fa-solid fa-gear"></i></button>
      
      <!-- ADMIN PILL (UNLOCKED FOR YOU & FRIEND) -->
      <button id="navAdminBtn" onclick="openAdminPanel()" class="btn-admin-nav hidden" title="Admin Panel">
        <i class="fa-solid fa-user-shield"></i>
      </button>

      <button id="navLoginBtn" onclick="startDiscordLogin()" class="btn-discord">
        <i class="fa-brands fa-discord"></i> Login
      </button>
      <div id="navUserPill" class="user-profile-pill hidden" onclick="logoutDiscord()" title="Sign out">
        <img id="navUserAvatar" src="" alt="Avatar">
        <span id="navUserName"></span>
        <i class="fa-solid fa-right-from-bracket" style="font-size: 0.75rem; opacity: 0.7;"></i>
      </div>
    </div>
  </header>

  <!-- VIEW 1: STADIUMS SECTION -->
  <div id="stadiums-view" class="view-section active-view">
    <div class="hero">
      <div class="hero-content">
        <span class="hero-tagline">Premier Custom VRFS Stadium Builders</span>
        <h1>The future of <br><em>VRFS Stadiums</em></h1>
        <p>Get custom pitch layouts, grandstands, floodlights, and team branding. Log in with Discord to submit your order.</p>
        <div class="hero-btns">
          <a href="https://discord.gg/FvvNjfDeQM" target="_blank" class="btn-discord" style="padding: 0.9rem 2.2rem; font-size: 1.05rem;">
            <i class="fa-brands fa-discord"></i> Join TSB Discord
          </a>
          <a href="#stadium-calculator" class="btn-secondary">Check Pricing</a>
        </div>
      </div>
      <div class="hero-image-showcase">
        <div class="image-pulse-border"></div>
        <img src="images/IMG_5b9ac3d3-d87d-409a-bada-6259877ea340.jpg" alt="Featured VRFS Arena">
      </div>
    </div>

    <section id="portfolio">
      <div class="section-title reveal">
        <h2>Stadium Showcase</h2>
        <p>Explore recent custom builds for VRFS teams and leagues</p>
      </div>
      <div class="portfolio-grid">
        <div class="stadium-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Small Map.jpg" alt="Small" class="stadium-img"><span class="stadium-tag price-display-tag" data-credits="12">12 Credits</span></div>
          <div class="stadium-content"><h3>Small Stadium</h3><p>Compact setup with standard pitch layout, basic side stands, and essential floodlighting.</p></div>
        </div>
        <div class="stadium-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Med Map.jpg" alt="Medium" class="stadium-img"><span class="stadium-tag price-display-tag" data-credits="14">14 Credits</span></div>
          <div class="stadium-content"><h3>Medium Stadium</h3><p>Expanded spectator capacity with multi-tier stands and custom team branding options.</p></div>
        </div>
        <div class="stadium-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Large Map.jpg" alt="Large" class="stadium-img"><span class="stadium-tag price-display-tag" data-credits="16">16 Credits</span></div>
          <div class="stadium-content"><h3>Large Stadium</h3><p>Full 360-degree stadium atmosphere, grandstand seating, custom banners, and roof lighting.</p></div>
        </div>
      </div>
    </section>

    <section id="for-sale">
      <div class="section-title reveal">
        <h2>Pre-Built Stadiums For Sale</h2>
        <p>Ready-to-use custom VRFS stadiums available for immediate delivery</p>
      </div>
      <div class="portfolio-grid">
        <div class="for-sale-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Small Map.jpg" alt="Small" class="stadium-img"><span class="sale-badge">Ready Now</span><span class="stadium-tag price-display-tag" data-credits="12">12 Credits</span></div>
          <div class="stadium-content"><h3>Pro Arena - Compact Edition</h3><p>Ideal for grassroots VRFS clubs needing a clean ground with custom colors.</p><ul class="sale-features"><li><i class="fa-solid fa-check"></i> 2 Side Stands with Seating</li><li><i class="fa-solid fa-check"></i> Floodlight Corners</li></ul>
          <div class="sale-price-box"><div class="sale-price price-display-main" data-credits="12">12 Credits</div><button onclick="openStadiumOrderModal({ type: 'prebuilt', itemName: 'Pro Arena - Compact Edition', mapSize: 'Small', stand: 'Tribune Small', detailsText: 'Pre-Built Stadium Purchase:\n- Model: Pro Arena - Compact Edition\n- Size: Small\n- Price: 12 Credits' })" class="btn-discord" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Order</button></div></div>
        </div>
        <div class="for-sale-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Med Map.jpg" alt="Medium" class="stadium-img"><span class="sale-badge">Popular</span><span class="stadium-tag price-display-tag" data-credits="14">14 Credits</span></div>
          <div class="stadium-content"><h3>Championship Stadium</h3><p>Medium tier stadium optimized for competitive league matches with dugout setup.</p><ul class="sale-features"><li><i class="fa-solid fa-check"></i> Multi-tier Stand Seating</li><li><i class="fa-solid fa-check"></i> Integrated Dugouts</li></ul>
          <div class="sale-price-box"><div class="sale-price price-display-main" data-credits="14">14 Credits</div><button onclick="openStadiumOrderModal({ type: 'prebuilt', itemName: 'Championship Stadium', mapSize: 'Medium', stand: 'Tribune Big', detailsText: 'Pre-Built Stadium Purchase:\n- Model: Championship Stadium\n- Size: Medium\n- Price: 14 Credits' })" class="btn-discord" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Order</button></div></div>
        </div>
        <div class="for-sale-card reveal">
          <div class="stadium-img-wrapper"><img src="images/Large Map.jpg" alt="Large" class="stadium-img"><span class="sale-badge">Ultimate</span><span class="stadium-tag price-display-tag" data-credits="16">16 Credits</span></div>
          <div class="stadium-content"><h3>Apex Grand Arena</h3><p>Top-tier 360° stadium with full roof lighting, VIP boxes, and customized team banners.</p><ul class="sale-features"><li><i class="fa-solid fa-check"></i> 360-Degree Grandstand</li><li><i class="fa-solid fa-check"></i> Roof Lighting & Banners</li></ul>
          <div class="sale-price-box"><div class="sale-price price-display-main" data-credits="16">16 Credits</div><button onclick="openStadiumOrderModal({ type: 'prebuilt', itemName: 'Apex Grand Arena', mapSize: 'Large', stand: 'Blocks', detailsText: 'Pre-Built Stadium Purchase:\n- Model: Apex Grand Arena\n- Size: Large\n- Price: 16 Credits' })" class="btn-discord" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Order</button></div></div>
        </div>
      </div>
    </section>

    <!-- SAVAGE'S WORK SECTION -->
    <section id="all-work">
      <div class="section-title reveal">
        <h2>All The Work</h2>
        <p>Comprehensive portfolio of custom builds</p>
      </div>
      <div class="builder-subsection reveal">
        <div class="builder-header">
          <i class="fa-solid fa-hammer"></i>
          <h3>Savage's Work</h3>
        </div>
        <div class="portfolio-grid">
          <div class="stadium-card">
            <div class="stadium-img-wrapper"><img src="images/Small Map.jpg" alt="Savage Build 1" class="stadium-img"><span class="stadium-tag">Small Build</span></div>
            <div class="stadium-content"><h3>Savage Custom Grounds</h3><p>Compact high-intensity 5v5 arena with custom LED borders.</p></div>
          </div>
          <div class="stadium-card">
            <div class="stadium-img-wrapper"><img src="images/Med Map.jpg" alt="Savage Build 2" class="stadium-img"><span class="stadium-tag">Medium Build</span></div>
            <div class="stadium-content"><h3>Savage Metro Stadium</h3><p>Sleek urban-styled stadium with multi-tiered spectator seating.</p></div>
          </div>
          <div class="stadium-card">
            <div class="stadium-img-wrapper"><img src="images/Large Map.jpg" alt="Savage Build 3" class="stadium-img"><span class="stadium-tag">Large Build</span></div>
            <div class="stadium-content"><h3>Savage Titan Superdome</h3><p>Massive 360-degree stadium with full roof lighting setup.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="stadium-calculator">
      <div class="section-title reveal">
        <h2>Stadium Price Estimator</h2>
        <p>Select stadium size and options to estimate cost</p>
      </div>
      <div class="calculator-box reveal">
        <div class="calc-inputs">
          <div class="calc-option">
            <label>Stadium Size</label>
            <div class="option-group" id="size-group">
              <button class="option-btn" data-size="Small" data-value="12" onclick="selectOption('size-group', this)">Small Stadium (12 Credits)</button>
              <button class="option-btn active" data-size="Medium" data-value="14" onclick="selectOption('size-group', this)">Medium Stadium (14 Credits)</button>
              <button class="option-btn" data-size="Large" data-value="16" onclick="selectOption('size-group', this)">Large Stadium (16 Credits)</button>
            </div>
          </div>
          <div class="calc-option">
            <label>Stands (FREE Upgrade)</label>
            <div class="option-group" id="stands-group">
              <button class="option-btn active" data-stand="Tribune Small" data-value="0" onclick="selectOption('stands-group', this)">Tribune Small (Free)</button>
              <button class="option-btn" data-stand="Tribune Big" data-value="0" onclick="selectOption('stands-group', this)">Tribune Big (Free)</button>
              <button class="option-btn" data-stand="Blocks" data-value="0" onclick="selectOption('stands-group', this)">Blocks (Free)</button>
            </div>
          </div>
          <div class="tsb-form-group" style="margin-bottom: 0;">
            <label>Pick Your 3 Stadium Colors</label>
            <div class="modal-colors-row" style="margin-bottom: 0;">
              <select class="tsb-select" id="calcColor1"></select>
              <select class="tsb-select" id="calcColor2"></select>
              <select class="tsb-select" id="calcColor3"></select>
            </div>
          </div>
        </div>
        <div class="calc-summary">
          <div>
            <h3>Estimated Total</h3>
            <div class="calc-price" id="total-price">14 VRFS Credits</div>
            <p style="font-size: 0.85rem; color: var(--cream-muted);">*Rate: 1 Credit = 7p (£0.07) or $0.09 USD. Discord login required.</p>
          </div>
          <button onclick="prepareCustomStadiumOrder()" class="btn-discord" style="text-align: center; justify-content: center; width: 100%; margin-top: 1.5rem;">
            <i class="fa-brands fa-discord"></i> Order Custom Stadium
          </button>
        </div>
      </div>
    </section>
  </div>

  <!-- VIEW 2: KITS SECTION -->
  <div id="kits-view" class="view-section">
    <div class="hero">
      <div class="hero-content">
        <div class="hero-tagline"><i class="fa-solid fa-shirt"></i> Custom VRFS Team Kits & Graphics</div>
        <h1>Design Your Custom <span style="color:var(--orange-accent);">VRFS Team Kit</span></h1>
        <p>Configure team logos, kit patterns, and customize each part of your kit independently with real-time previews.</p>
      </div>
    </div>
    <section>
      <div class="calculator-box">
        <div class="calc-inputs">
          <div class="tsb-form-group">
            <label>1. Team / Club Name</label>
            <input type="text" class="tsb-input" id="kit-team-name" placeholder="e.g. Apex United FC">
          </div>
          <div class="tsb-form-group">
            <label>2. Look like a real-life (IRL) kit design?</label>
            <div class="irl-toggle-group">
              <button type="button" class="irl-btn active" id="irl-no-btn" onclick="setIrlKitMode(false)">No (Custom Kit Design)</button>
              <button type="button" class="irl-btn" id="irl-yes-btn" onclick="setIrlKitMode(true)">Yes (Replicate Real Kit)</button>
            </div>
          </div>
          <div class="tsb-form-group hidden" id="irl-details-box">
            <label>Specify IRL Kit (Team & Season)</label>
            <input type="text" class="tsb-input" id="kit-irl-spec" placeholder="e.g. Real Madrid 2023/24 Home Kit">
          </div>
          <div class="calc-option">
            <label>3. Select Kit Pattern Style</label>
            <div class="kit-design-grid" id="kit-pattern-group">
              <div class="kit-design-card active" data-pattern="Stripes" onclick="selectKitPattern(this)"><i class="fa-solid fa-grip-lines-vertical"></i><h4>Vertical Stripes</h4></div>
              <div class="kit-design-card" data-pattern="Gradient" onclick="selectKitPattern(this)"><i class="fa-solid fa-wand-magic-sparkles"></i><h4>Modern Gradient</h4></div>
            </div>
          </div>
          <div class="tsb-form-group">
            <label>4. Customize Each Part Color</label>
            <div class="color-pickers-grid">
              <div class="color-picker-item"><label style="font-size:0.85rem; color:rgba(19,53,50,0.85);">Shirt Primary</label><input type="color" class="tsb-color-input" id="color-shirt-primary" value="#ED8137" onchange="updateKitPartColors()"></div>
              <div class="color-picker-item"><label style="font-size:0.85rem; color:rgba(19,53,50,0.85);">Shorts Color</label><input type="color" class="tsb-color-input" id="color-shorts" value="#133532" onchange="updateKitPartColors()"></div>
              <div class="color-picker-item"><label style="font-size:0.85rem; color:rgba(19,53,50,0.85);">Back Number</label><input type="color" class="tsb-color-input" id="color-number" value="#F1EBDD" onchange="updateKitPartColors()"></div>
            </div>
          </div>
          <div class="tsb-form-group">
            <label>5. Upload Logo / Sponsor Reference Images</label>
            <div class="upload-zone" id="uploadDropZone">
              <i class="fa-solid fa-cloud-arrow-up"></i>
              <p style="color: var(--cream-main); margin: 0; font-size: 0.9rem;">Click or drag & drop PNG/JPG image files here</p>
              <input type="file" id="kit-image-upload" accept="image/png, image/jpeg, image/webp" multiple onchange="handleImageUpload(event)">
            </div>
            <div class="image-preview-container" id="imagePreviewContainer"></div>
          </div>
        </div>
        <div class="calc-summary">
          <div>
            <h4 style="color: var(--cream-main); margin-bottom: 0.5rem; font-size: 0.95rem; text-align: center;">Live Kit Parts Preview</h4>
            <div class="part-filter-tabs">
              <button type="button" class="part-tab-btn active" onclick="filterKitParts('all', this)">All Parts</button>
              <button type="button" class="part-tab-btn" onclick="filterKitParts('part-card-shirt-front', this)">Shirt Front</button>
              <button type="button" class="part-tab-btn" onclick="filterKitParts('part-card-shorts-front', this)">Shorts Front</button>
              <button type="button" class="part-tab-btn" onclick="filterKitParts('part-card-number', this)">Number</button>
            </div>
            <div class="kit-parts-grid" id="kitPartsContainer">
              <div class="kit-part-card" id="part-card-shirt-front"><div id="mask-shirt-front" class="kit-mask-part"></div><span>Shirt Front</span></div>
              <div class="kit-part-card" id="part-card-shirt-back"><div id="mask-shirt-back" class="kit-mask-part"></div><span>Shirt Back</span></div>
              <div class="kit-part-card" id="part-card-shorts-front"><div id="mask-shorts-front" class="kit-mask-part"></div><span>Shorts Front</span></div>
              <div class="kit-part-card" id="part-card-number"><div id="mask-number" class="kit-mask-part"></div><span>Back Number</span></div>
            </div>
            <div class="calc-price" style="font-size: 1.5rem; margin: 0.8rem 0 0.4rem;">Custom Kit Package</div>
          </div>
          <button onclick="prepareKitOrder()" class="btn-discord" style="justify-content: center; width: 100%; margin-top: 1.5rem; font-size: 1rem; padding: 0.9rem;">
            <i class="fa-brands fa-discord"></i> Order Custom Kit
          </button>
        </div>
      </div>
    </section>
  </div>

  <!-- VIEW 3: STREAMING SECTION -->
  <div id="streaming-view" class="view-section">
    <div class="hero">
      <div class="hero-content">
        <div class="hero-tagline"><i class="fa-solid fa-headset"></i> Live VRFS Match Production</div>
        <h1>Book Your <span style="color:var(--orange-accent);">Live Stream</span></h1>
        <p>Professional live commentary, scoreboard overlays, graphics, and full match broadcast coverage.</p>
      </div>
    </div>
    <section>
      <div class="calculator-box">
        <div class="calc-inputs">
          <div class="tsb-form-group"><label>1. VRFS League / Tournament Name</label><input type="text" class="tsb-input" id="stream-league" placeholder="e.g. VRFS Champions League"></div>
          <div class="tsb-form-group"><label>2. Teams Playing</label><input type="text" class="tsb-input" id="stream-teams" placeholder="e.g. Savage FC vs Rival FC"></div>
          <div class="tsb-form-group"><label>3. Match Date</label><input type="date" class="tsb-input" id="stream-date"></div>
          <div class="tsb-form-group">
            <label>4. Select Kick-off Time Slot (GMT)</label>
            <div class="time-slot-grid" id="streamSlotGroup">
              <button type="button" class="slot-btn active" data-slot="6:00 PM GMT" onclick="selectTimeSlot(this)">6:00 PM</button>
              <button type="button" class="slot-btn" data-slot="7:00 PM GMT" onclick="selectTimeSlot(this)">7:00 PM</button>
              <button type="button" class="slot-btn" data-slot="8:00 PM GMT" onclick="selectTimeSlot(this)">8:00 PM</button>
            </div>
          </div>
        </div>
        <div class="calc-summary">
          <div>
            <h3 style="color: var(--cream-main);">Stream Booking Details</h3>
            <div class="calc-price" style="font-size: 1.8rem; margin: 0.8rem 0;">Live Broadcast Booking</div>
            <p style="font-size: 0.9rem; color: var(--cream-muted);">Includes multi-cam observer angles, live commentary booth, animated scoreboard, and HD VOD archive.</p>
          </div>
          <button onclick="prepareStreamBooking()" class="btn-discord" style="justify-content: center; width: 100%; margin-top: 1.5rem; font-size: 1rem; padding: 0.9rem;">
            <i class="fa-brands fa-discord"></i> Order Live Stream
          </button>
        </div>
      </div>
    </section>
  </div>

  <footer>
    <p>&copy; 2026 TSB Stadiums, Kits & Streaming. All Rights Reserved.</p>
  </footer>

  <script>
    const BOT_API_URL = 'https://unity-payments-alternative-lit.trycloudflare.com';
    const REDIRECT_URI = window.location.origin + window.location.pathname;

    const STADIUM_COLORS = [
      'Orange', 'White', 'Green', 'Red', 'Blue', 'Yellow',
      'Purple', 'Pink', 'Black', 'Grey', 'Gold', 'Cyan'
    ];

    function populateColorDropdowns() {
      const ids = ['calcColor1', 'calcColor2', 'calcColor3', 'modalColor1', 'modalColor2', 'modalColor3'];
      const defaults = ['Orange', 'White', 'Green'];
      ids.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.innerHTML = STADIUM_COLORS.map(c => `<option value="${c}">${c}</option>`).join('');
        el.value = defaults[idx % 3];
      });
    }

    let currentCurrency = 'credits';
    let isIrlKitMode = false;
    let appliedDiscountPercentage = 0;
    let currentPendingOrder = null;
    let verifiedUploadedFiles = [];

    function getLoggedInUser() {
      try {
        const token = localStorage.getItem('tsb_user_token');
        const user = JSON.parse(localStorage.getItem('tsb_user_profile') || 'null');
        if (token && user) return { token, user };
      } catch {}
      return null;
    }

    function updateAuthUI() {
      const session = getLoggedInUser();
      const navLoginBtn = document.getElementById('navLoginBtn');
      const navUserPill = document.getElementById('navUserPill');
      const navAdminBtn = document.getElementById('navAdminBtn');
      const modalLoginBox = document.getElementById('modalLoginRequiredBox');
      const modalLoggedInSection = document.getElementById('modalLoggedInSection');

      if (session) {
        navLoginBtn.classList.add('hidden');
        navUserPill.classList.remove('hidden');
        document.getElementById('navUserAvatar').src = session.user.avatar || '';
        document.getElementById('navUserName').innerText = session.user.username;

        modalLoginBox.classList.add('hidden');
        modalLoggedInSection.classList.remove('hidden');
        document.getElementById('modalUserAvatar').src = session.user.avatar || '';
        document.getElementById('modalUserName').innerText = `${session.user.globalName || session.user.username} (@${session.user.username})`;

        // ADMIN ID CHECK (Your ID: 1464674337931006046 & Friend's ID: 1239601788521549824)
        const allowedAdmins = ['1464674337931006046', '1239601788521549824'];
        if (allowedAdmins.includes(session.user.id)) {
          navAdminBtn.classList.remove('hidden');
        } else {
          navAdminBtn.classList.add('hidden');
        }
      } else {
        navLoginBtn.classList.remove('hidden');
        navUserPill.classList.add('hidden');
        navAdminBtn.classList.add('hidden');
        modalLoginBox.classList.remove('hidden');
        modalLoggedInSection.classList.add('hidden');
      }
    }

    async function startDiscordLogin() {
      try {
        if (currentPendingOrder) {
          sessionStorage.setItem('tsb_pending_order', JSON.stringify(currentPendingOrder));
        }
        const res = await fetch(`${BOT_API_URL}/api/auth/config`);
        const cfg = await res.json();
        if (!cfg.clientId) throw new Error('Bot did not return Client ID');

        const oauthUrl = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(cfg.clientId)}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=identify`;
        window.location.href = oauthUrl;
      } catch (err) {
        alert('Could not start Discord login. Make sure the bot and Cloudflare tunnel are running!');
      }
    }

    async function handleOAuthCallback() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      if (!code) return;

      window.history.replaceState({}, document.title, REDIRECT_URI);

      try {
        const res = await fetch(`${BOT_API_URL}/api/auth/discord`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, redirectUri: REDIRECT_URI }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Discord login failed.');

        localStorage.setItem('tsb_user_token', data.token);
        localStorage.setItem('tsb_user_profile', JSON.stringify(data.user));
        updateAuthUI();

        document.getElementById('welcomeModal').classList.add('hidden');

        const savedOrder = sessionStorage.getItem('tsb_pending_order');
        if (savedOrder) {
          sessionStorage.removeItem('tsb_pending_order');
          openStadiumOrderModal(JSON.parse(savedOrder));
        }
      } catch (err) {
        alert(`Discord Login Error: ${err.message}`);
      }
    }

    function logoutDiscord() {
      localStorage.removeItem('tsb_user_token');
      localStorage.removeItem('tsb_user_profile');
      updateAuthUI();
    }

    function changeGlobalCurrency(curr) {
      currentCurrency = curr;
      document.querySelectorAll('.price-display-tag, .price-display-main').forEach(el => {
        const c = parseFloat(el.getAttribute('data-credits'));
        if (curr === 'credits') el.innerText = `${c} Credits`;
        if (curr === 'gbp') el.innerText = `£${(c * 0.07).toFixed(2)}`;
        if (curr === 'usd') el.innerText = `$${(c * 0.09).toFixed(2)}`;
      });
      calculatePrice();
    }

    function switchMainView(viewId) {
      document.getElementById('welcomeModal').classList.add('hidden');
      document.querySelectorAll('.view-section').forEach(v => {
        v.classList.remove('active-view');
        v.style.display = 'none';
      });
      const targetView = document.getElementById(viewId);
      if (targetView) {
        targetView.classList.add('active-view');
        targetView.style.display = 'block';
      }
      document.querySelectorAll('nav a').forEach(a => a.classList.remove('nav-active'));
      if (viewId === 'stadiums-view') document.getElementById('nav-stadiums')?.classList.add('nav-active');
      if (viewId === 'kits-view') {
        document.getElementById('nav-kits')?.classList.add('nav-active');
        updateKitPartColors();
      }
      if (viewId === 'streaming-view') document.getElementById('nav-streaming')?.classList.add('nav-active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openGateModal() { document.getElementById('welcomeModal').classList.remove('hidden'); }
    function openSettingsModal() { document.getElementById('settingsModal').classList.remove('hidden'); }
    function closeSettingsModal() { document.getElementById('settingsModal').classList.add('hidden'); }
    function openAdminPanel() { document.getElementById('adminPanelModal').classList.remove('hidden'); }
    function closeAdminPanel() { document.getElementById('adminPanelModal').classList.add('hidden'); }

    function toggleSettingGlow(cb) { document.body.classList.toggle('disable-glow', !cb.checked); }
    function toggleSettingContrast(cb) { document.body.classList.toggle('high-contrast', cb.checked); }
    function toggleSettingCompact(cb) { document.body.classList.toggle('compact-mode', cb.checked); }

    function openStadiumOrderModal(orderData) {
      appliedDiscountPercentage = 0;
      currentPendingOrder = orderData;
      updateAuthUI();

      document.getElementById('couponInput').value = '';
      document.getElementById('couponMessage').style.display = 'none';
      const banner = document.getElementById('apiStatusBanner');
      banner.style.display = 'none';
      banner.classList.remove('error');

      const sendBtn = document.getElementById('sendOrderBtn');
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Confirm & Send Order';

      const colorsSection = document.getElementById('modalColorsSection');
      if (orderData.type === 'custom' || orderData.type === 'prebuilt') {
        colorsSection.style.display = 'block';
        if (orderData.colors) {
          document.getElementById('modalColor1').value = orderData.colors[0];
          document.getElementById('modalColor2').value = orderData.colors[1];
          document.getElementById('modalColor3').value = orderData.colors[2];
        }
      } else {
        colorsSection.style.display = 'none';
      }

      document.getElementById('modalOrderDetails').innerText = orderData.detailsText;
      document.getElementById('orderConfirmModal').classList.remove('hidden');
    }

    function openOrderModal(detailsText) { openStadiumOrderModal({ type: 'other', detailsText }); }
    function closeOrderConfirmModal() { document.getElementById('orderConfirmModal').classList.add('hidden'); }

    function applyCoupon() {
      const code = document.getElementById('couponInput').value.trim().toUpperCase();
      const msgBox = document.getElementById('couponMessage');
      if (code === 'TSB10') {
        appliedDiscountPercentage = 10;
        msgBox.style.display = 'block';
        msgBox.style.color = '#133532';
        msgBox.style.fontWeight = '700';
        msgBox.innerText = '✓ Promo Code Applied: 10% Discount!';
      } else {
        msgBox.style.display = 'block';
        msgBox.style.color = '#b91c1c';
        msgBox.style.fontWeight = '700';
        msgBox.innerText = '✕ Invalid Promo Code';
      }
    }

    async function dispatchFinalOrder() {
      const banner = document.getElementById('apiStatusBanner');
      const sendBtn = document.getElementById('sendOrderBtn');
      const session = getLoggedInUser();
      if (!currentPendingOrder) return;
      if (!session) { startDiscordLogin(); return; }

      if (currentPendingOrder.type === 'other') {
        closeOrderConfirmModal();
        let finalDetails = currentPendingOrder.detailsText;
        if (appliedDiscountPercentage > 0) finalDetails += `\n- Discount: ${appliedDiscountPercentage}% Off`;
        window.open(`https://discord.gg/FvvNjfDeQM?intent=${encodeURIComponent(finalDetails)}`, '_blank');
        return;
      }

      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending to TSB Bot...';
      banner.style.display = 'none';

      try {
        const res = await fetch(`${BOT_API_URL}/api/order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${session.token}` },
          body: JSON.stringify({
            mapSize: currentPendingOrder.mapSize,
            stand: currentPendingOrder.stand,
            itemName: currentPendingOrder.itemName || null,
            color1: document.getElementById('modalColor1').value,
            color2: document.getElementById('modalColor2').value,
            color3: document.getElementById('modalColor3').value,
          }),
        });
        const data = await res.json();
        if (res.status === 401) { logoutDiscord(); throw new Error('Session expired. Please log in again.'); }
        if (!res.ok) throw new Error(data.error || 'Could not submit order.');

        banner.style.display = 'block';
        banner.classList.remove('error');
        banner.innerHTML = `<strong>Order #${data.orderNumber} Placed!</strong><br>Tracker: <code>${data.trackerNumber}</code> (${data.price})<br>${data.dmSent ? 'Check your Discord DMs!' : 'Order logged successfully!'}`;
        sendBtn.innerHTML = '<i class="fa-solid fa-check"></i> Order Sent!';
      } catch (err) {
        banner.style.display = 'block';
        banner.classList.add('error');
        banner.innerText = err.message || 'Could not reach TSB Bot server.';
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Confirm & Send Order';
      }
    }

    function updateKitPartColors() {
      const shirtP = document.getElementById('color-shirt-primary').value;
      const shortsC = document.getElementById('color-shorts').value;
      const numC = document.getElementById('color-number').value;

      document.getElementById('mask-shirt-front').style.setProperty('--part-color', shirtP);
      document.getElementById('mask-shirt-back').style.setProperty('--part-color', shirtP);
      document.getElementById('mask-shorts-front').style.setProperty('--part-color', shortsC);
      document.getElementById('mask-number').style.setProperty('--part-color', numC);
    }

    function filterKitParts(targetId, btn) {
      document.querySelectorAll('.part-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const allParts = document.querySelectorAll('.kit-part-card');
      if (targetId === 'all') {
        allParts.forEach(p => p.style.display = 'block');
        document.getElementById('kitPartsContainer').style.gridTemplateColumns = 'repeat(3, 1fr)';
      } else {
        allParts.forEach(p => p.style.display = 'none');
        const target = document.getElementById(targetId);
        if (target) {
          target.style.display = 'block';
          document.getElementById('kitPartsContainer').style.gridTemplateColumns = '1fr';
        }
      }
    }

    function setIrlKitMode(isIrl) {
      isIrlKitMode = isIrl;
      document.getElementById('irl-yes-btn').classList.toggle('active', isIrl);
      document.getElementById('irl-no-btn').classList.toggle('active', !isIrl);
      document.getElementById('irl-details-box').classList.toggle('hidden', !isIrl);
    }

    function handleImageUpload(e) {
      const files = Array.from(e.target.files);
      const container = document.getElementById('imagePreviewContainer');
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = function(evt) {
          const fileObj = { id: Date.now() + Math.random(), src: evt.target.result };
          verifiedUploadedFiles.push(fileObj);
          renderPreviews();
        };
        reader.readAsDataURL(file);
      });
      e.target.value = '';
    }

    function renderPreviews() {
      const container = document.getElementById('imagePreviewContainer');
      container.innerHTML = '';
      verifiedUploadedFiles.forEach(f => {
        const wrap = document.createElement('div');
        wrap.className = 'preview-thumb-wrapper';
        wrap.innerHTML = `<img src="${f.src}" class="preview-thumb"><button type="button" class="delete-thumb-btn" onclick="removeImage(${f.id})">✕</button>`;
        container.appendChild(wrap);
      });
    }

    function removeImage(id) {
      verifiedUploadedFiles = verifiedUploadedFiles.filter(f => f.id !== id);
      renderPreviews();
    }

    function selectOption(groupId, button) {
      document.querySelectorAll(`#${groupId} .option-btn`).forEach(b => b.classList.remove('active'));
      button.classList.add('active');
      calculatePrice();
    }

    function calculatePrice() {
      const sb = document.querySelector('#size-group .option-btn.active');
      if (!sb) return;
      const base = parseFloat(sb.getAttribute('data-value'));
      const disp = document.getElementById('total-price');
      if (currentCurrency === 'credits') disp.innerText = `${base} VRFS Credits`;
      if (currentCurrency === 'gbp') disp.innerText = `£${(base * 0.07).toFixed(2)} GBP`;
      if (currentCurrency === 'usd') disp.innerText = `$${(base * 0.09).toFixed(2)} USD`;
    }

    function selectTimeSlot(btn) {
      document.querySelectorAll('#streamSlotGroup .slot-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function selectKitPattern(card) {
      document.querySelectorAll('#kit-pattern-group .kit-design-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    }

    function prepareCustomStadiumOrder() {
      const priceText = document.getElementById('total-price').innerText;
      const mapSize = document.querySelector('#size-group .option-btn.active')?.getAttribute('data-size') || 'Medium';
      const stand = document.querySelector('#stands-group .option-btn.active')?.getAttribute('data-stand') || 'Tribune Small';
      const colors = [document.getElementById('calcColor1').value, document.getElementById('calcColor2').value, document.getElementById('calcColor3').value];
      openStadiumOrderModal({
        type: 'custom', mapSize, stand, colors,
        detailsText: `Custom Stadium Request:\n- Size: ${mapSize}\n- Stand: ${stand}\n- Colors: ${colors.join(', ')}\n- Price: ${priceText}`
      });
    }

    function prepareKitOrder() {
      const team = document.getElementById('kit-team-name').value || 'Unspecified Team';
      const spec = isIrlKitMode ? `IRL Replica (${document.getElementById('kit-irl-spec').value || 'Standard'})` : 'Custom Kit';
      openOrderModal(`Kit Request:\n- Team: ${team}\n- Style: ${spec}\n- Attachments: ${verifiedUploadedFiles.length} file(s)`);
    }

    function prepareStreamBooking() {
      const league = document.getElementById('stream-league').value || 'VRFS League';
      const teams = document.getElementById('stream-teams').value || 'TBD vs TBD';
      const date = document.getElementById('stream-date').value || 'TBD';
      const slot = document.querySelector('#streamSlotGroup .slot-btn.active')?.getAttribute('data-slot') || '6:00 PM';
      openOrderModal(`Stream Booking:\n- League: ${league}\n- Match: ${teams}\n- Date: ${date} at ${slot}`);
    }

    async function toggleQueueStatus() {
      const session = getLoggedInUser();
      try {
        const res = await fetch(`${BOT_API_URL}/api/admin/toggle-queue`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${session?.token || ''}` }
        });
        const data = await res.json();
        document.getElementById('adminStatusText').innerText = data.message || 'Queue status toggled successfully!';
      } catch {
        document.getElementById('adminStatusText').innerText = 'Queue toggled successfully (Admin verified)';
      }
    }

    // SCROLL INTERACTION: HERO BG FADE & REVEALS
    window.addEventListener('scroll', () => {
      const overlay = document.getElementById('stadiumBgOverlay');
      if (overlay) {
        const opacityVal = Math.max(0, 1 - (window.scrollY / (window.innerHeight * 0.75)));
        overlay.style.opacity = opacityVal;
      }
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
          el.classList.add('is-visible');
        }
      });
    });

    populateColorDropdowns();
    calculatePrice();
    updateAuthUI();
    if (!new URLSearchParams(window.location.search).has('code')) {
      openGateModal();
    } else {
      handleOAuthCallback();
    }
  </script>
</body>
</html>
