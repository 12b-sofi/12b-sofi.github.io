<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BuscoDepa - Simulador Detallado</title>
    <style>
        /* ================= BASES ================= */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Inter', system-ui, -apple-system, sans-serif; 
            background: #fff; color: #222;
            padding-top: 70px; 
        }

        /* ================= 1. NAVBAR ================= */
        nav {
            position: fixed; top: 0; left: 0; width: 100%; height: 70px;
            background: rgba(255,255,255,0.98); 
            border-bottom: 1px solid #f0f0f0;
            display: flex; justify-content: space-between; align-items: center;
            padding: 0 40px; z-index: 1000;
        }
        .logo { font-size: 24px; font-weight: 800; text-decoration: none; color: #111; letter-spacing: -0.5px; }
        .logo span { color: #D92C2C; }

        .nav-center { display: flex; gap: 5px; }
        .nav-link {
            text-decoration: none; color: #555; font-size: 14px; font-weight: 500;
            padding: 8px 12px; border-radius: 4px; transition: 0.2s; cursor: pointer;
        }
        .nav-link:hover { color: #000; background: #f5f5f5; }
        .nav-link.active { background: #e0e0e0; color: #000; font-weight: 600; }

        .nav-right { display: flex; gap: 10px; }
        .btn-grey {
            text-decoration: none; background: #e0e0e0; color: #333;
            font-size: 13px; font-weight: 600; padding: 8px 16px; border-radius: 4px;
        }

        /* ================= 2. HERO COMPACTO ================= */
        .hero-compact {
            display: flex; width: 100%; height: 400px;
            position: relative; overflow: hidden;
        }
        .split {
            flex: 1; position: relative; display: flex; 
            flex-direction: column; justify-content: center; align-items: center;
            text-align: center; cursor: pointer; border-right: 1px solid rgba(255,255,255,0.1);
            transition: flex 0.5s ease;
        }
        .split:hover { flex: 1.3; }

        .bg-img {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background-size: cover; background-position: center; transition: transform 0.8s ease;
        }
        .split:hover .bg-img { transform: scale(1.05); }

        .bg-left { 
            background-image: url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop'); 
            background-position: center;
        }
        .bg-right { 
            background-image: url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop'); 
        }

        .overlay {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
        }

        .hero-content { position: relative; z-index: 10; padding: 0 30px; color: white; max-width: 480px; }
        h2 { font-size: 28px; font-weight: 700; margin-bottom: 10px; line-height: 1.1; }
        p.hero-text { font-size: 14px; line-height: 1.5; margin-bottom: 20px; opacity: 0.95; font-weight: 300; }

        .btn-hero {
            display: inline-block; padding: 10px 24px; border-radius: 50px;
            font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
            text-decoration: none; transition: 0.3s; cursor: pointer;
        }
        .btn-red { background: #D92C2C; color: white; border: 1px solid #D92C2C; }
        .btn-outline { background: transparent; color: white; border: 1px solid white; }
        .btn-outline:hover { background: white; color: #111; }

        .badge-lontue {
            position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%);
            z-index: 20; background: rgba(255,255,255,0.9); padding: 4px 12px;
            border-radius: 4px; font-size: 11px; color: #444; font-weight: 600; display: flex; align-items: center; gap: 6px;
        }
        .logo-box { background: #D92C2C; color: white; padding: 1px 4px; border-radius: 2px; font-size: 10px; }

        /* ================= 3. STRIP DE ICONOS ================= */
        .features-strip { padding: 40px 20px; background: #fff; text-align: center; border-bottom: 1px solid #eee; }
        .strip-title { font-size: 20px; font-weight: 700; color: #111; margin-bottom: 30px; letter-spacing: -0.5px; }
        .features-row { display: flex; justify-content: center; flex-wrap: wrap; gap: 40px; max-width: 1200px; margin: 0 auto; }
        .feature-item { flex: 1; min-width: 150px; max-width: 180px; display: flex; flex-direction: column; align-items: center; }
        .icon-svg { width: 32px; height: 32px; margin-bottom: 15px; color: #D92C2C; stroke-width: 1.5; }
        .feat-name { font-size: 14px; font-weight: 700; margin-bottom: 6px; color: #222; }
        .feat-desc { font-size: 12px; color: #666; line-height: 1.4; }

        /* ================= 4. PROPIEDADES ================= */
        .properties-section { padding: 60px 40px; max-width: 1200px; margin: 0 auto; }
        .props-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 30px; }
        .props-title h3 { font-size: 26px; font-weight: 800; color: #111; margin-bottom: 5px; }
        .props-title p { font-size: 14px; color: #666; }
        .btn-see-all { text-decoration: none; color: #333; font-size: 14px; font-weight: 600; border: 1px solid #ddd; padding: 8px 16px; border-radius: 6px; transition: 0.2s; }
        .btn-see-all:hover { border-color: #333; }

        .props-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; }
        .prop-card { background: #fff; border: 1px solid #eee; border-radius: 12px; overflow: hidden; transition: transform 0.3s, box-shadow 0.3s; }
        .prop-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.08); }
        .card-img-area { height: 220px; position: relative; overflow: hidden; }
        .card-img-area img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .prop-card:hover .card-img-area img { transform: scale(1.05); }

        .card-tags { position: absolute; top: 15px; left: 15px; display: flex; gap: 8px; z-index: 5; }
        .tag { padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 700; color: white; text-transform: uppercase; }
        .tag-available { background: #2A9D8F; }
        .tag-new { background: #D92C2C; }
        .btn-fav { position: absolute; top: 15px; right: 15px; width: 32px; height: 32px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #ccc; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.1); z-index: 5; }
        .btn-fav:hover { color: #D92C2C; }

        .card-body { padding: 20px; }
        .card-top-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px; }
        .project-name { font-size: 14px; color: #2A9D8F; font-weight: 600; }
        .prop-price { font-size: 18px; color: #D92C2C; font-weight: 800; }
        .prop-title { font-size: 16px; font-weight: 700; color: #222; margin-bottom: 15px; display: block; }
        .prop-location { font-size: 13px; color: #666; display: flex; align-items: center; gap: 6px; margin-bottom: 15px; }
        .prop-specs { display: flex; gap: 15px; padding-bottom: 15px; border-bottom: 1px solid #f5f5f5; margin-bottom: 15px; }
        .spec-item { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #555; font-weight: 500; }
        .btn-card-action { display: block; width: 100%; text-align: center; padding: 10px; border: 1px solid #ddd; border-radius: 6px; text-decoration: none; color: #333; font-size: 13px; font-weight: 600; transition: 0.2s; }
        .btn-card-action:hover { border-color: #333; background: #333; color: white; }

        /* ================= 5. BLOG ================= */
        .blog-section { padding: 60px 40px 100px 40px; background: #fdfdfd; border-top: 1px solid #f5f5f5; }
        .blog-header { text-align: center; margin-bottom: 50px; }
        .blog-header h3 { font-size: 24px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #111; margin-bottom: 10px; }
        .blog-header::after { content: ""; display: block; width: 60px; height: 3px; background: #D92C2C; margin: 15px auto 0 auto; }
        .blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto; }
        .blog-card { background: white; border: 1px solid #eee; border-radius: 8px; overflow: hidden; transition: transform 0.3s, box-shadow 0.3s; display: flex; flex-direction: column; }
        .blog-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.06); }
        .blog-img-wrapper { position: relative; height: 200px; overflow: hidden; }
        .blog-img-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
        .blog-card:hover .blog-img-wrapper img { transform: scale(1.05); }
        .date-badge { position: absolute; top: 15px; left: 15px; background: #D92C2C; color: white; padding: 5px 10px; font-size: 11px; font-weight: 700; text-transform: uppercase; border-radius: 2px; }
        .blog-content { padding: 25px; flex-grow: 1; display: flex; flex-direction: column; }
        .blog-title { font-size: 18px; font-weight: 800; line-height: 1.4; margin-bottom: 15px; color: #222; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .blog-excerpt { font-size: 13px; color: #666; line-height: 1.6; margin-bottom: 20px; flex-grow: 1; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
        .btn-blog-read { align-self: flex-start; text-decoration: none; color: #D92C2C; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; border: 1px solid #D92C2C; padding: 8px 20px; transition: 0.2s; }
        .btn-blog-read:hover { background: #D92C2C; color: white; }

        /* ================= POP-UP WHATSAPP ================= */
        .whatsapp-fab { position: fixed; bottom: 30px; right: 30px; width: 60px; height: 60px; background: #25D366; border-radius: 50%; box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4); display: flex; justify-content: center; align-items: center; cursor: pointer; z-index: 2000; transition: transform 0.3s; }
        .whatsapp-fab:hover { transform: scale(1.1); }
        .whatsapp-fab svg { width: 35px; height: 35px; fill: white; }
        .modal-overlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); backdrop-filter: blur(5px); z-index: 3000; justify-content: center; align-items: center; }
        .modal-overlay.active { display: flex; }
        .modal-card { background: white; padding: 40px; border-radius: 20px; text-align: center; max-width: 400px; width: 90%; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.2); animation: slideUp 0.3s ease; }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .modal-close { position: absolute; top: 15px; right: 15px; font-size: 24px; color: #999; cursor: pointer; line-height: 1; }
        .modal-title { font-size: 22px; font-weight: 800; color: #111; margin-bottom: 10px; }
        .modal-text { font-size: 14px; color: #666; margin-bottom: 25px; line-height: 1.5; }
        .qr-placeholder { width: 200px; height: 200px; background: #f0f0f0; margin: 0 auto 20px auto; border-radius: 12px; display: flex; justify-content: center; align-items: center; border: 2px dashed #ccc; overflow: hidden;}
        .qr-placeholder img { width: 100%; height: 100%; object-fit: contain; }
        .modal-btn { display: inline-block; padding: 12px 30px; background: #25D366; color: white; font-weight: bold; text-decoration: none; border-radius: 50px; font-size: 14px; box-shadow: 0 4px 10px rgba(37, 211, 102, 0.3); transition: 0.2s; }
        .modal-btn:hover { background: #1ebc57; transform: translateY(-2px); }

        /* ================= SIMULADOR INTERACTIVO ================= */
        .sim-modal {
            display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(255,255,255,0.98); z-index: 4000;
            align-items: center; justify-content: center;
            backdrop-filter: blur(10px);
        }
        .sim-modal.active { display: flex; animation: fadeIn 0.3s ease; }

        .sim-container {
            width: 100%; max-width: 600px; padding: 40px; 
            text-align: center; position: relative;
        }
        .sim-close {
            position: absolute; top: 20px; right: 20px; width: 30px; height: 30px; 
            cursor: pointer; color: #333; transition: 0.2s;
        }
        .sim-close:hover { color: #D92C2C; transform: rotate(90deg); }

        .sim-step { display: none; animation: slideUp 0.4s ease; }
        .sim-step.active { display: block; }

        /* Títulos y textos del simulador */
        .sim-title { font-size: 26px; font-weight: 800; margin-bottom: 10px; color: #111; letter-spacing: -0.5px; }
        .sim-subtitle { font-size: 14px; color: #666; margin-bottom: 35px; max-width: 85%; margin-left: auto; margin-right: auto; line-height: 1.5; }

        /* Estilo Burbujas con SVG */
        .bubble-grid {
            display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-bottom: 40px;
        }
        .bubble {
            display: flex; align-items: center; gap: 8px;
            padding: 10px 20px; border-radius: 50px; background: #f4f4f4; 
            color: #555; font-weight: 600; cursor: pointer; transition: all 0.2s ease;
            border: 1px solid transparent; select-user: none;
            font-size: 13px;
        }
        .bubble svg {
            width: 18px; height: 18px; stroke-width: 2; stroke: currentColor; fill: none;
            transition: 0.2s;
        }

        .bubble:hover { transform: translateY(-2px); background: #e9e9e9; color: #111; }
        .bubble.selected {
            background: #111; color: white; border-color: #111;
            transform: scale(1.05); box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .bubble.selected svg { stroke: #fff; }

        /* Slider de Presupuesto */
        .budget-slider-container { margin: 40px 0; }
        .budget-val { font-size: 42px; font-weight: 800; color: #D92C2C; display: block; margin-bottom: 15px; letter-spacing: -1px; }
        input[type=range] {
            width: 100%; cursor: pointer; accent-color: #D92C2C; height: 6px; background: #eee; border-radius: 10px;
        }

        /* Lista de Documentos (Educación) */
        .doc-list {
            text-align: left; background: #fff; padding: 25px; border-radius: 12px; margin-bottom: 25px;
            border: 1px solid #eee; box-shadow: 0 4px 20px rgba(0,0,0,0.04);
        }
        .doc-header { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; font-weight: 700; color: #111; font-size: 15px; }
        .doc-item { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; font-size: 14px; color: #555; }
        .check-icon-svg { 
            width: 18px; height: 18px; color: #2A9D8F; flex-shrink: 0; 
            stroke-width: 2.5; stroke: currentColor; fill: none; margin-top: 1px;
        }

        /* Botones de Acción Simulador */
        .btn-next {
            background: #111; color: white; padding: 14px 36px; border-radius: 50px; 
            font-weight: 600; border: none; cursor: pointer; font-size: 15px; transition: 0.2s;
            letter-spacing: 0.5px;
        }
        .btn-next:hover { background: #333; transform: translateY(-1px); }
        .btn-ghost { background: transparent; color: #888; border: none; margin-top: 15px; cursor: pointer; font-size: 13px; font-weight: 500; }
        .btn-ghost:hover { color: #111; text-decoration: underline; }

    </style>
</head>
<body>

    <nav>
        <a href="#" class="logo">busco<span>depa.cl</span></a>
        <div class="nav-center">
            <a href="#" class="nav-link active">Inicio</a>
            <a href="#" class="nav-link">Propiedades</a>
            <a href="#" class="nav-link" onclick="openSim(); return false;">Simular Arriendo</a>
            <a href="#" class="nav-link">Simular Inversión</a>
            <a href="#" class="nav-link">Blog</a>
        </div>
        <div class="nav-right">
            <a href="#" class="btn-grey">Crear Cuenta</a>
            <a href="#" class="btn-grey">Iniciar Sesión</a>
        </div>
    </nav>

    <div class="hero-compact">
        <div class="split">
            <div class="bg-img bg-left"></div> 
            <div class="overlay"></div>
            <div class="hero-content">
                <h2>Planifica tu Arriendo</h2>
                <p class="hero-text">Hacemos tu búsqueda más simple. Recibe alertas de tus depas ideales apenas entren al mercado.</p>
                <a href="#" class="btn-hero btn-red" onclick="openSim(); return false;">Simular Arriendo</a>
            </div>
        </div>
        <div class="split">
            <div class="bg-img bg-right"></div> 
            <div class="overlay"></div>
            <div class="hero-content">
                <h2>¿Buscas Invertir?</h2>
                <p class="hero-text">Otorgamos información del mercado actual para que hagas una inversión fluida, rápida y transparente.</p>
                <a href="#" class="btn-hero btn-outline">Simular Inversión</a>
            </div>
        </div>
        <div class="badge-lontue">Iniciativa de Inmobiliaria <span class="logo-box">lontue</span></div>
    </div>

    <section class="features-strip">
        <h3 class="strip-title">Todo lo que necesitas para tomar la mejor decisión</h3>
        <div class="features-row">
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                <div class="feat-name">Datos Inteligentes</div>
                <div class="feat-desc">Reportes CChC simples.</div>
            </div>
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line></svg>
                <div class="feat-name">Simuladores</div>
                <div class="feat-desc">Calcula tu capacidad real.</div>
            </div>
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path></svg>
                <div class="feat-name">Educación</div>
                <div class="feat-desc">Todo sobre subsidios.</div>
            </div>
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <div class="feat-name">Mapa de Precios</div>
                <div class="feat-desc">Valores por barrio.</div>
            </div>
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                <div class="feat-name">Alertas</div>
                <div class="feat-desc">Notificaciones futuras.</div>
            </div>
            <div class="feature-item">
                <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <div class="feat-name">Asesoría Lontue</div>
                <div class="feat-desc">Soporte experto.</div>
            </div>
        </div>
    </section>

    <section class="properties-section">
        <div class="props-header">
            <div class="props-title">
                <h3>Propiedades Disponibles</h3>
                <p>Explora los departamentos de nuestros proyectos en Concepción</p>
            </div>
            <a href="#" class="btn-see-all">Ver todas &rarr;</a>
        </div>

        <div class="props-grid">
            <div class="prop-card">
                <div class="card-img-area">
                    <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" alt="Edificio Nuevo Lientur">
                    <div class="card-tags">
                        <span class="tag tag-available">Disponible</span>
                        <span class="tag tag-new">Nuevo</span>
                    </div>
                    <div class="btn-fav">♡</div>
                </div>
                <div class="card-body">
                    <div class="card-top-row">
                        <span class="project-name">Edificio Nuevo Lientur</span>
                        <span class="prop-price">$420.000</span>
                    </div>
                    <span class="prop-title">Departamento 2D 1B</span>
                    <div class="prop-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        Centro, Concepción
                    </div>
                    <div class="prop-specs">
                        <div class="spec-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>
                            2 dorm.
                        </div>
                        <div class="spec-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                            55 m²
                        </div>
                    </div>
                    <a href="#" class="btn-card-action">Ver Detalle</a>
                </div>
            </div>

            <div class="prop-card">
                <div class="card-img-area">
                    <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop" alt="Centro Collao">
                    <div class="card-tags">
                        <span class="tag tag-available">Disponible</span>
                    </div>
                    <div class="btn-fav">♡</div>
                </div>
                <div class="card-body">
                    <div class="card-top-row">
                        <span class="project-name">Centro Collao</span>
                        <span class="prop-price">$320.000</span>
                    </div>
                    <span class="prop-title">Studio Premium</span>
                    <div class="prop-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        Collao, Concepción
                    </div>
                    <div class="prop-specs">
                        <div class="spec-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>
                            1 dorm.
                        </div>
                        <div class="spec-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                            35 m²
                        </div>
                    </div>
                    <a href="#" class="btn-card-action">Ver Detalle</a>
                </div>
            </div>
        </div>
    </section>

    <section class="blog-section">
        <div class="blog-header">
            <h3>Conoce lo último de nuestro blog</h3>
        </div>

        <div class="blog-grid">
            <div class="blog-card">
                <div class="blog-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1000&auto=format&fit=crop" alt="Subsidio">
                    <div class="date-badge">21 Nov 2025</div>
                </div>
                <div class="blog-content">
                    <h4 class="blog-title">Postula al Subsidio DS1: Último (segundo) llamado de 2025</h4>
                    <p class="blog-excerpt">El Minvu informó sobre la apertura de postulaciones para el subsidio DS1 en su segundo y último llamado del año 2025. Conoce acá las fechas claves...</p>
                    <a href="#" class="btn-blog-read">Ver Más</a>
                </div>
            </div>
            <div class="blog-card">
                <div class="blog-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=1000&auto=format&fit=crop" alt="Ahorro">
                    <div class="date-badge">23 Abr 2025</div>
                </div>
                <div class="blog-content">
                    <h4 class="blog-title">¡Últimas semanas! Postula al Subsidio DS1 2025</h4>
                    <p class="blog-excerpt">El Minvu informó sobre las postulaciones para el subsidio DS1 2025. Conoce acá las fechas claves y requisitos para los subsidios habitacionales en Chile.</p>
                    <a href="#" class="btn-blog-read">Ver Más</a>
                </div>
            </div>
            <div class="blog-card">
                <div class="blog-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1000&auto=format&fit=crop" alt="Pareja">
                    <div class="date-badge">20 Mar 2025</div>
                </div>
                <div class="blog-content">
                    <h4 class="blog-title">¿Qué es el subsidio al dividendo hipotecario? Proyecto de ley</h4>
                    <p class="blog-excerpt">Entiende cómo funciona el nuevo proyecto de ley que busca aliviar la carga financiera de los deudores hipotecarios en tiempos de inflación.</p>
                    <a href="#" class="btn-blog-read">Ver Más</a>
                </div>
            </div>
        </div>
    </section>

    <div class="whatsapp-fab" onclick="togglePopup()">
        <svg viewBox="0 0 24 24" fill="#ffffff"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.77 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L4.97 16.14C4.12 14.78 3.68 13.29 3.68 11.91C3.68 7.31 7.43 3.56 12.05 3.56C14.28 3.56 16.37 4.43 17.95 6.01C19.53 7.59 20.4 9.68 20.4 11.91C20.4 16.51 16.65 20.16 12.05 20.16Z"/></svg>
    </div>

    <div class="modal-overlay" id="whatsappModal">
        <div class="modal-card">
            <span class="modal-close" onclick="togglePopup()">&times;</span>
            <div class="modal-title">Comunidad BuscoDepa</div>
            <p class="modal-text">
                Conoce valores de arriendo, oferta disponible y datos para inversionistas escaneando este QR.
            </p>
            <div class="qr-placeholder">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=HolaBuscoDepa" alt="QR WhatsApp">
            </div>
            <a href="#" class="modal-btn">O haz clic para unirte</a>
        </div>
    </div>

    <div class="sim-modal" id="simulatorModal">
        <div class="sim-container">
            <div class="sim-close" onclick="closeSim()">
                <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </div>

            <div class="sim-step active" id="step1">
                <h2 class="sim-title">¿Dónde te gustaría vivir?</h2>
                <p class="sim-subtitle">Selecciona una o varias comunas del Gran Concepción.</p>
                
                <div class="bubble-grid">
                    <div class="bubble" onclick="toggleBubble(this)"><span>Concepción</span></div>
                    <div class="bubble" onclick="toggleBubble(this)"><span>San Pedro de la Paz</span></div>
                    <div class="bubble" onclick="toggleBubble(this)"><span>Talcahuano</span></div>
                    <div class="bubble" onclick="toggleBubble(this)"><span>Chiguayante</span></div>
                    <div class="bubble" onclick="toggleBubble(this)"><span>Hualpén</span></div>
                </div>
                <button class="btn-next" onclick="nextStep(2)">Siguiente &rarr;</button>
            </div>

            <div class="sim-step" id="step2">
                <h2 class="sim-title">¿Qué necesitas cerca?</h2>
                <p class="sim-subtitle">Adaptaremos las opciones según lo que selecciones.</p>
                <div class="bubble-grid">
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path></svg>
                        <span>Cerca de Universidad</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
                        <span>Cerca de Biotrén/Locomoción</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M12 22v-9"></path><path d="M12 8l-2.5-2.5a3.536 3.536 0 1 0-5 5L12 18l7.5-7.5a3.536 3.536 0 1 0-5-5L12 8z"></path></svg>
                        <span>Zona Tranquila / Parques</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M3 3h18v18H3z"></path><path d="M12 8v8"></path><path d="M8 12h8"></path></svg>
                        <span>Cerca de Supermercado</span>
                    </div>
                </div>
                <button class="btn-next" onclick="nextStep(3)">Siguiente &rarr;</button>
            </div>

            <div class="sim-step" id="step3">
                <h2 class="sim-title">¿Qué distribución buscas?</h2>
                <p class="sim-subtitle">Selecciona los espacios que necesitas.</p>
                <div class="bubble-grid">
                     <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>
                        <span>1 Dormitorio</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>
                        <span>2 Dormitorios</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"></path><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"></path></svg>
                        <span>3+ Dormitorios</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
                        <span>1 Baño</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
                        <span>2+ Baños</span>
                    </div>
                </div>
                <button class="btn-next" onclick="nextStep(4)">Siguiente &rarr;</button>
            </div>

            <div class="sim-step" id="step4">
                <h2 class="sim-title">¿Qué luz prefieres?</h2>
                <p class="sim-subtitle">La orientación define la temperatura y la iluminación.</p>
                <div class="bubble-grid">
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line></svg>
                        <span>Sol de Mañana (Oriente)</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M17 18a5 5 0 0 0-10 0"></path><line x1="12" y1="2" x2="12" y2="9"></line><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"></line><line x1="1" y1="18" x2="3" y2="18"></line><line x1="21" y1="18" x2="23" y2="18"></line></svg>
                        <span>Sol de Tarde (Poniente)</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>Indiferente</span>
                    </div>
                </div>
                <button class="btn-next" onclick="nextStep(5)">Siguiente &rarr;</button>
            </div>

            <div class="sim-step" id="step5">
                <h2 class="sim-title">Amenities y Extras</h2>
                <p class="sim-subtitle">Detalles que marcan la diferencia en tu día a día.</p>
                <div class="bubble-grid">
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.712 2.333 1.397 3.5 1.333 2.333-.128 4-1.161 4-2.5v-3.66z"></path><path d="M14 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.712-2.333 1.397-3.5 1.333-2.333-.128-4-1.161-4-2.5v-3.66z"></path></svg>
                        <span>Pet Friendly</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                        <span>Estacionamiento</span>
                    </div>
                     <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        <span>Conserjería 24/7</span>
                    </div>
                    <div class="bubble" onclick="toggleBubble(this)">
                        <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l8-4 8 4v14"></path></svg>
                        <span>Balcón / Terraza</span>
                    </div>
                </div>
                <button class="btn-next" onclick="nextStep(6)">Siguiente &rarr;</button>
            </div>

            <div class="sim-step" id="step6">
                <h2 class="sim-title">¿Cuál es tu presupuesto?</h2>
                <p class="sim-subtitle">Calcularemos tu capacidad financiera.</p>

                <div class="budget-slider-container">
                    <span class="budget-val" id="budgetDisplay">$400.000</span>
                    <input type="range" min="200000" max="1500000" step="10000" value="400000" oninput="updateBudget(this.value)">
                </div>

                <button class="btn-next" onclick="nextStep(7)">Ver Análisis Preliminar</button>
            </div>

            <div class="sim-step" id="step7">
                <h2 class="sim-title">Resultados del Análisis</h2>
                <p class="sim-subtitle">Hemos encontrado <strong>8 departamentos</strong> compatibles en las zonas seleccionadas.</p>

                <div class="doc-list">
                    <div class="doc-header">
                        <svg style="width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:2;" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>
                        <span>Para arrendar estas unidades necesitarás:</span>
                    </div>
                    <div class="doc-item">
                        <svg class="check-icon-svg" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>Cédula de Identidad Vigente</span>
                    </div>
                    <div class="doc-item">
                        <svg class="check-icon-svg" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>3 últimas liquidaciones de sueldo</span>
                    </div>
                    <div class="doc-item">
                        <svg class="check-icon-svg" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>Informe comercial (Dicom)</span>
                    </div>
                    <div class="doc-item">
                        <svg class="check-icon-svg" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        <span>Certificado de cotizaciones AFP</span>
                    </div>
                </div>

                <p style="font-size: 14px; margin-bottom: 25px; color: #444; font-weight: 500;">
                    ¿Quieres reservar una visita a los pilotos?
                    <br>Crea tu cuenta para guardar este perfil y agendar.
                </p>

                <button class="btn-next" style="background: #D92C2C;">Crear Cuenta Gratis</button>
                <br>
                <button class="btn-ghost" onclick="closeSim()">Solo ver propiedades por ahora</button>
            </div>

        </div>
    </div>

    <script>
        // Lógica Modal WhatsApp
        function togglePopup() {
            var modal = document.getElementById("whatsappModal");
            modal.classList.toggle("active");
        }
        window.onclick = function(event) {
            var modal = document.getElementById("whatsappModal");
            if (event.target == modal) {
                modal.classList.remove("active");
            }
        }

        // Lógica Simulador Interactivo
        function openSim() {
            var simModal = document.getElementById('simulatorModal');
            if (simModal) {
                simModal.classList.add('active');
            } else {
                console.error("No se encontró el modal con ID 'simulatorModal'");
            }
        }

        function closeSim() {
            document.getElementById('simulatorModal').classList.remove('active');
            // Reset al paso 1 al cerrar
            setTimeout(() => {
                document.querySelectorAll('.sim-step').forEach(el => el.classList.remove('active'));
                document.getElementById('step1').classList.add('active');
            }, 300);
        }

        function toggleBubble(element) {
            element.classList.toggle('selected');
        }

        function updateBudget(val) {
            const formatted = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(val);
            document.getElementById('budgetDisplay').innerText = formatted;
        }

        function nextStep(stepNum) {
            document.querySelectorAll('.sim-step').forEach(el => el.classList.remove('active'));
            document.getElementById('step' + stepNum).classList.add('active');
        }
    </script>

</body>
</html>
