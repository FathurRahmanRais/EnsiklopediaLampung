<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Ensiklopedia Buku Lampung — Sang Bumi Ruwa Jurai (Laravel 10)')</title>
    
    <!-- Favicon Icon Siger Lampung -->
    <link rel="icon" type="image/png" href="/images/siger_lampung.png">
    <link rel="apple-touch-icon" href="/images/siger_lampung.png">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
    
    <!-- Ionicons Script -->
    <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
    <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            background-color: #f8fafc;
            color: #0f172a;
            line-height: 1.6;
        }

        .container {
            width: 100%;
            max-width: 1000px;
            margin: 0 auto;
            padding: 80px 20px 60px 20px;
        }

        header.laravel-header {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            background-color: #ffffff;
            border-bottom: 2px solid #f59e0b;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            z-index: 100;
            padding: 12px 24px;
        }

        header .header-wrapper {
            max-width: 1000px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .siger-badge {
            background-color: #fffbeb;
            border: 1px solid #fde68a;
            padding: 6px 10px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .btn-random {
            padding: 10px 16px;
            border-radius: 8px;
            border: 1px solid #d97706;
            background-color: #fffbeb;
            color: #92400e;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 6px;
            transition: all 0.2s ease;
        }

        .btn-random:hover {
            background-color: #fef3c7;
        }

        .book-card {
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-left: 4px solid #f59e0b;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 16px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .book-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
        }

        .book-title {
            font-family: 'Merriweather', Georgia, serif;
            font-size: 18px;
            font-weight: 700;
            color: #1d4ed8;
            text-decoration: none;
        }

        .book-title:hover {
            text-decoration: underline;
        }

        .category-pill {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.2s ease;
        }

        .category-pill.active {
            background-color: #1d4ed8;
            color: #ffffff;
            border: 1px solid #1d4ed8;
        }

        .category-pill.inactive {
            background-color: #ffffff;
            color: #475569;
            border: 1px solid #e2e8f0;
        }

        .category-pill.inactive:hover {
            border-color: #cbd5e1;
            background-color: #f8fafc;
        }

        footer.laravel-footer {
            width: 100%;
            background-color: #ffffff;
            border-top: 2px solid #e2e8f0;
            padding: 24px 32px;
            margin-top: 40px;
            box-shadow: 0 -4px 16px rgba(0,0,0,0.02);
        }

        footer .footer-wrapper {
            max-width: 1000px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
    </style>

    @yield('styles')
</head>
<body>

    <!-- Header Blade Component (Laravel 10) -->
    <header class="laravel-header">
        <div class="header-wrapper">
            <div style="display: flex; align-items: center; gap: 12px;">
                <div class="siger-badge">
                    <svg width="26" height="22" viewBox="0 0 100 80" fill="none">
                        <path d="M 5,65 Q 10,40 20,35 Q 25,50 30,30 Q 38,45 42,20 Q 46,40 50,10 Q 54,40 58,20 Q 62,45 70,30 Q 75,50 80,35 Q 90,40 95,65 Q 50,75 5,65 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
                        <circle cx="50" cy="30" r="4" fill="#dc2626"/>
                    </svg>
                    <div>
                        <h1 style="font-size: 15px; font-weight: 800; color: #0f172a; margin: 0; line-height: 1.2;">
                            <a href="{{ route('home') }}" style="color: inherit; text-decoration: none;">Ensiklopedia Buku Lampung</a>
                        </h1>
                        <span style="font-size: 9.5px; color: #b45309; font-weight: 700; letter-spacing: 0.8px;">
                            SANG BUMI RUWA JURAI (LARAVEL 10)
                        </span>
                    </div>
                </div>
            </div>

            <a href="{{ route('books.random') }}" class="btn-random" title="Rekomendasi Acak Buku Lampung">
                <ion-icon name="shuffle-outline" style="font-size: 16px; color: #d97706;"></ion-icon>
                Acak Buku
            </a>
        </div>
    </header>

    <!-- Main Content Container -->
    <main class="container">
        @yield('content')
    </main>

    <!-- Footer Blade Component (Laravel 10) -->
    <footer class="laravel-footer">
        <div class="footer-wrapper">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 20px;">📚</span>
                    <div>
                        <strong style="font-size: 14px; color: #0f172a;">Ensiklopedia Buku Lampung &bull; Framework Laravel 10</strong>
                        <p style="font-size: 11px; color: #64748b; margin: 0;">Portal Literatur & Katalog Akademis Sang Bumi Ruwa Jurai</p>
                    </div>
                </div>
                <div style="display: flex; gap: 16px; font-size: 12.5px; font-weight: 600;">
                    <a href="{{ route('home') }}" style="color: #1d4ed8; text-decoration: none;">Beranda</a>
                    <a href="{{ route('home', ['category' => 'Sejarah & Perjuangan']) }}" style="color: #475569; text-decoration: none;">Sejarah</a>
                    <a href="{{ route('home', ['category' => 'Bahasa & Sastra Daerah']) }}" style="color: #475569; text-decoration: none;">Bahasa & Sastra Daerah</a>
                    <a href="{{ route('home', ['category' => 'Antropologi & Adat Istiadat']) }}" style="color: #475569; text-decoration: none;">Adat Lampung</a>
                </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 12px; color: #64748b;">
                <p style="margin: 0;">
                    &copy; {{ date('Y') }} <strong>Ensiklopedia Buku Lampung (Laravel 10)</strong>. Hak Cipta Dilindungi Undang-Undang.
                </p>
                <p style="margin: 0; font-style: italic; color: #047857;">
                    "Piil Pesenggiri &bull; Nemui Nyimah &bull; Nengah Nyappur &bull; Sakai Sambayan"
                </p>
            </div>
        </div>
    </footer>

    @yield('scripts')
</body>
</html>
