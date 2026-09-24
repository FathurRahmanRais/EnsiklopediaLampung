@extends('layouts.app')

@section('title', $book->nama . ' — Ensiklopedia Buku Lampung')

@section('content')
    <div style="display: flex; flex-direction: column; gap: 20px;">
        <!-- Back Navigation & Actions -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
            <a href="{{ route('home') }}" style="display: flex; align-items: center; gap: 6px; color: #1d4ed8; font-weight: 700; font-size: 13px; text-decoration: none; background-color: #eff6ff; padding: 8px 14px; border-radius: 8px; border: 1px solid #bfdbfe;">
                <ion-icon name="arrow-back-outline"></ion-icon>
                Kembali ke Katalog
            </a>
            
            <div style="display: flex; gap: 10px; align-items: center;">
                <a href="{{ route('books.downloadPdf', ['id' => $book->id]) }}" style="display: flex; align-items: center; gap: 6px; color: #ffffff; font-weight: 700; font-size: 12.5px; text-decoration: none; background-color: #dc2626; padding: 8px 14px; border-radius: 8px; box-shadow: 0 2px 6px rgba(220, 38, 38, 0.2);">
                    <ion-icon name="download-outline"></ion-icon>
                    Unduh Naskah PDF
                </a>
                <span style="font-size: 12px; color: #92400e; background-color: #fffbeb; padding: 6px 12px; border-radius: 20px; border: 1px solid #fde68a; font-weight: 700;">
                    Kategori: {{ $book->periode }}
                </span>
            </div>
        </div>

        @if(session('success'))
            <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; padding: 12px 16px; border-radius: 8px; font-size: 13px; font-weight: 600;">
                ✓ {{ session('success') }}
            </div>
        @endif

        <!-- Title Banner Card -->
        <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-left: 5px solid #d97706; border-radius: 12px; padding: 24px; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
                <span style="font-size: 11.5px; font-weight: 800; color: #047857; letter-spacing: 0.8px; text-transform: uppercase; background-color: #ecfdf5; padding: 4px 10px; border-radius: 6px;">
                    ENSIKLOPEDIA BUKU LAMPUNG &bull; KHAZANAH LITERASI REGIONAL
                </span>
                <span style="font-size: 11px; color: #dc2626; font-weight: 700; background-color: #fef2f2; padding: 3px 8px; border-radius: 4px; border: 1px solid #fecaca;">
                    📄 Formats PDF Ready
                </span>
            </div>
            <h1 style="font-size: 24px; font-weight: 800; color: #0f172a; margin: 0 0 10px 0; font-family: 'Merriweather', Georgia, serif; line-height: 1.4;">
                {{ $book->nama }}
            </h1>
            <div style="font-size: 13.5px; color: #475569;">
                Penulis / Peneliti: <strong style="color: #b45309;">{{ $book->penemu }}</strong> &bull; Penerbit: <strong style="color: #1d4ed8;">{{ $book->lokasi_fosil }} ({{ $book->hidup }})</strong>
            </div>
        </div>

        <!-- Abstract & Keywords -->
        <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
            <h3 style="font-size: 14px; font-weight: 800; color: #1d4ed8; letter-spacing: 0.5px; margin: 0 0 10px 0; text-transform: uppercase; display: flex; align-items: center; gap: 8px;">
                <ion-icon name="document-text-outline" style="font-size: 18px;"></ion-icon>
                Abstrak & Ringkasan Buku
            </h3>
            <p style="font-size: 14px; color: #334155; line-height: 1.75; text-align: justify; margin: 0; font-style: italic;">
                "{{ $book->deskripsi }}"
            </p>
        </div>

        <!-- Formatter Sitasi Box -->
        <div style="background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 18px; display: flex; flex-direction: column; gap: 10px;">
            <strong style="font-size: 13px; color: #92400e; display: flex; align-items: center; gap: 6px;">
                <ion-icon name="quote-outline" style="font-size: 18px;"></ion-icon>
                Format Sitasi / Kutipan Jurnal Akademis
            </strong>
            <div style="font-size: 12.5px; color: #334155;">
                <strong style="color: #047857;">APA Format:</strong><br />
                <code style="background-color: #ffffff; padding: 6px 10px; border-radius: 6px; display: block; margin-top: 4px; border: 1px solid #fde68a; font-family: monospace;">{{ $book->apa_citation }}</code>
            </div>
            <div style="font-size: 12.5px; color: #334155;">
                <strong style="color: #1d4ed8;">MLA Format:</strong><br />
                <code style="background-color: #ffffff; padding: 6px 10px; border-radius: 6px; display: block; margin-top: 4px; border: 1px solid #fde68a; font-family: monospace;">{{ $book->mla_citation }}</code>
            </div>
        </div>

        <!-- PDF File Upload Form Card -->
        <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 20px; display: flex; flex-direction: column; gap: 10px;">
            <h3 style="font-size: 14px; font-weight: 800; color: #0f172a; margin: 0; display: flex; align-items: center; gap: 8px;">
                <ion-icon name="cloud-upload-outline" style="font-size: 18px; color: #1d4ed8;"></ion-icon>
                Upload / Perbarui Berkas Dokumen PDF Buku Ini
            </h3>
            <p style="font-size: 12.5px; color: #475569; margin: 0;">
                Unggah dokumen buku dalam format PDF (Maksimal 10MB) untuk menggantikan atau memperbarui file naskah yang dapat diunduh oleh pembaca.
            </p>
            <form action="{{ route('books.uploadPdf', ['id' => $book->id]) }}" method="POST" enctype="multipart/form-data" style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 6px;">
                @csrf
                <input type="file" name="pdf_file" accept="application/pdf" required style="font-size: 12.5px; padding: 8px; background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; flex: 1;">
                <button type="submit" style="padding: 8px 18px; background-color: #047857; color: #ffffff; border: none; border-radius: 8px; font-size: 12.5px; font-weight: 700; cursor: pointer;">
                    Unggah PDF
                </button>
            </form>
        </div>

        <!-- Academic Metadata Grid -->
        <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
            <h3 style="font-size: 15px; font-weight: 800; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin: 0 0 14px 0;">
                Spesifikasi Katalog & Data Jurnal
            </h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px;">
                <div style="background-color: #f8fafc; padding: 10px 14px; border-radius: 8px; border: 1px solid #f1f5f9;">
                    <span style="font-size: 11.5px; color: #64748b; display: block; margin-bottom: 2px;">Halaman / Volume</span>
                    <strong style="font-size: 13.5px; color: #0f172a;">{{ $book->panjang }}</strong>
                </div>
                <div style="background-color: #f8fafc; padding: 10px 14px; border-radius: 8px; border: 1px solid #f1f5f9;">
                    <span style="font-size: 11.5px; color: #64748b; display: block; margin-bottom: 2px;">Bahasa Naskah</span>
                    <strong style="font-size: 13.5px; color: #0f172a;">{{ $book->tinggi }}</strong>
                </div>
                <div style="background-color: #f8fafc; padding: 10px 14px; border-radius: 8px; border: 1px solid #f1f5f9;">
                    <span style="font-size: 11.5px; color: #64748b; display: block; margin-bottom: 2px;">ISBN / DOI Kode</span>
                    <strong style="font-size: 13.5px; color: #0f172a;">{{ $book->berat }}</strong>
                </div>
                <div style="background-color: #f8fafc; padding: 10px 14px; border-radius: 8px; border: 1px solid #f1f5f9;">
                    <span style="font-size: 11.5px; color: #64748b; display: block; margin-bottom: 2px;">Institusi Penerbit</span>
                    <strong style="font-size: 13.5px; color: #0f172a;">{{ $book->lokasi_fosil }}</strong>
                </div>
            </div>
        </div>

        <!-- Full Article Content -->
        <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px; box-shadow: 0 4px 16px rgba(0,0,0,0.04);">
            <h2 style="font-size: 18px; font-weight: 800; color: #0f172a; border-bottom: 3px solid #1d4ed8; padding-bottom: 10px; margin: 0 0 18px 0; font-family: 'Merriweather', Georgia, serif;">
                Teks Lengkap & Ulasan Naskah Jurnal
            </h2>
            <div style="font-size: 15px; color: #334155; line-height: 1.85; font-family: 'Merriweather', Georgia, serif; text-align: justify;">
                {!! $book->article !!}
            </div>
        </div>
    </div>
@endsection
