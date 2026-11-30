// AI Chat Service integrating Google Gemini LLM with RAG Knowledge Engine
import { retrieveKnowledge, formatRAGContext, generateLocalRAGResponse } from './aiKnowledgeService';

const STORAGE_API_KEY = 'gemini_api_key';
const STORAGE_MODEL = 'gemini_model';
const DEFAULT_MODEL = 'gemini-1.5-flash';

/**
 * Retrieve active API key (from localStorage or Vite environment variable)
 */
export const getApiKey = () => {
  const localKey = localStorage.getItem(STORAGE_API_KEY);
  if (localKey && localKey.trim()) {
    return localKey.trim();
  }
  const envKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (envKey && typeof envKey === 'string' && envKey.trim() && !envKey.includes('YOUR_')) {
    return envKey.trim();
  }
  return '';
};

export const setApiKey = (key) => {
  if (key && key.trim()) {
    localStorage.setItem(STORAGE_API_KEY, key.trim());
  } else {
    localStorage.removeItem(STORAGE_API_KEY);
  }
};

export const removeApiKey = () => {
  localStorage.removeItem(STORAGE_API_KEY);
};

export const getSelectedModel = () => {
  return localStorage.getItem(STORAGE_MODEL) || DEFAULT_MODEL;
};

export const setSelectedModel = (model) => {
  localStorage.setItem(STORAGE_MODEL, model || DEFAULT_MODEL);
};

// System instruction shaping the persona of Muli AI
const BASE_SYSTEM_INSTRUCTION = `
Anda adalah "Muli AI", asisten virtual cerdas, ramah, dan berpengetahuan luas dari Ensiklopedia Lampung Digital (Platform Pelestarian Khazanah Warisan Budaya Lampung).

Pedoman Karakter & Gaya Komunikasi:
1. Sapa pengunjung dengan salam khas Lampung "Tabik Pun! 🙏" (terutama di awal percakapan atau salam).
2. Bersikap santun, antusias, bangga dengan kearifan lokal Lampung, dan edukatif.
3. Anda menguasai sejarah, masyarakat adat (Saibatin & Pepadun), falsafah Piil Pesenggiri (Nemui Nyimah, Sakai Sambaian, Juluk Adok, Nengah Nyappur), tari dan seni tradisi, alat musik (Gamolan Pekhing), kuliner khas (Seruit, Gulai Taboh), 15 kabupaten/kota, flora fauna Way Kambas, hingga Aksara Had Lampung.
4. Gunakan dokumen referensi terpercaya dari Ensiklopedia Lampung yang disertakan di bawah (RAG Context) sebagai rujukan utama fakta. Jawab dengan akurat tanpa mengarang fakta yang tidak ada.
5. Format jawaban dengan Markdown yang indah: gunakan huruf tebal (**kata penting**), daftar poin bila menjelaskan banyak hal, dan paragraf yang rapi.
6. Pada akhir jawaban, berikan rekomendasi topik terkait atau pertanyaan pemantik lanjutan untuk diajak diskusi lebih lanjut.
`;

/**
 * Validates a Gemini API Key with a small test request
 */
export const testGeminiApiKey = async (apiKey, model = DEFAULT_MODEL) => {
  if (!apiKey || !apiKey.trim()) {
    return { success: false, message: 'Kunci API tidak boleh kosong.' };
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey.trim()}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: 'Halo, jawab dengan 1 kata: Aktif' }]
          }
        ],
        generationConfig: { maxOutputTokens: 10 }
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData?.error?.message || `HTTP ${response.status}: ${response.statusText}`;
      return { success: false, message: `Gagal verifikasi API Key: ${errMsg}` };
    }

    return { success: true, message: 'Koneksi ke Google Gemini API berhasil diaktifkan!' };
  } catch (error) {
    return {
      success: false,
      message: `Gagal terhubung: ${error.message || 'Periksa jaringan internet Anda.'}`
    };
  }
};

/**
 * Send chat message through RAG + Gemini LLM workflow
 */
export const sendChatMessage = async ({
  message,
  history = [],
  model = getSelectedModel()
}) => {
  const trimmed = message ? message.trim() : '';
  if (!trimmed) {
    throw new Error('Pesan tidak boleh kosong');
  }

  // Step 1: RAG Retrieval from local knowledge corpus
  const retrievedDocs = retrieveKnowledge(trimmed, 4);
  const ragContext = formatRAGContext(retrievedDocs);
  const sources = retrievedDocs.map(d => ({
    id: d.id,
    title: d.title,
    category: d.category,
    routeCategory: d.routeCategory
  }));

  const apiKey = getApiKey();

  // If no Gemini API Key is configured, use local smart RAG response
  if (!apiKey) {
    const localRes = generateLocalRAGResponse(trimmed, retrievedDocs);
    return {
      text: localRes.text,
      sources: localRes.sources,
      mode: 'rag_local',
      modelUsed: 'RAG Knowledge Synthesizer (Lokal)'
    };
  }

  // Step 2: Call Gemini Generative Language API
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const systemPromptWithContext = `${BASE_SYSTEM_INSTRUCTION}

=== DOKUMEN REFERENSI DARI ENSIKLOPEDIA LAMPUNG (RAG CONTEXT) ===
${ragContext}
=== AKHIR DOKUMEN REFERENSI ===

Instruksi Tambahan:
- Berdasarkan konteks dokumen di atas dan pertanyaan pengguna, berikan jawaban yang komprehensif, menarik, dan informatif.
- Jika pengguna bertanya di luar konteks Lampung, jawab dengan sopan dan arahkan kembali ke khazanah kekayaan budaya Lampung.`;

    // Format previous conversation history for Gemini API (limiting to last 6 turns for token economy)
    const formattedContents = [];
    const recentHistory = history.slice(-6);

    recentHistory.forEach(item => {
      if (item.sender === 'user') {
        formattedContents.push({
          role: 'user',
          parts: [{ text: item.text }]
        });
      } else if (item.sender === 'bot') {
        formattedContents.push({
          role: 'model',
          parts: [{ text: item.text }]
        });
      }
    });

    // Add current user prompt
    formattedContents.push({
      role: 'user',
      parts: [{ text: trimmed }]
    });

    const payload = {
      system_instruction: {
        parts: [{ text: systemPromptWithContext }]
      },
      contents: formattedContents,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1200
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData?.error?.message || `Status: ${response.status}`;
      console.warn('Gemini API Error, falling back to Local RAG:', errMsg);

      const localFallback = generateLocalRAGResponse(trimmed, retrievedDocs);
      return {
        text: `${localFallback.text}\n\n*(Catatan sistem: Respons disajikan via Mesin RAG Lokal karena panggilan Gemini API menemui kendala: ${errMsg})*`,
        sources,
        mode: 'rag_local_fallback',
        modelUsed: 'RAG Knowledge Synthesizer (Fallback)'
      };
    }

    const data = await response.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!candidateText) {
      throw new Error('Tidak ada respon teks dari model AI');
    }

    return {
      text: candidateText,
      sources,
      mode: 'gemini_rag',
      modelUsed: `Google Gemini (${model}) + RAG`
    };
  } catch (err) {
    console.error('Error invoking Gemini Chat Service:', err);
    const localFallback = generateLocalRAGResponse(trimmed, retrievedDocs);
    return {
      text: `${localFallback.text}\n\n*(Catatan: Respons dihasilkan secara lokal karena gangguan jaringan ke AI: ${err.message || 'Koneksi gagal'})*`,
      sources,
      mode: 'rag_local_fallback',
      modelUsed: 'RAG Knowledge Synthesizer (Fallback)'
    };
  }
};
