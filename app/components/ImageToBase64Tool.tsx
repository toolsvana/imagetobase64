'use client';
import { useState } from 'react';

export default function ImageToBase64Tool() {
  const [base64, setBase64] = useState('');
  const [preview, setPreview] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setBase64(result);
      setPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(base64);
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Image to Base64 Converter</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Convert images to Base64 encoded strings. Perfect for embedding images in HTML, CSS, or JSON.</p>
        </div>

        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="file-input"/>
          <label htmlFor="file-input" className="cursor-pointer">
            <div className="flex flex-col items-center gap-4">
              <svg className="h-12 w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-lg font-medium text-white">Click to upload image</p>
                <p className="text-sm text-slate-400">PNG, JPG, GIF, WebP up to 10MB</p>
              </div>
            </div>
          </label>
        </div>

        {preview && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <h3 className="mb-4 text-sm font-medium text-slate-300">Preview</h3>
            <img src={preview} alt="Preview" className="max-h-64 rounded-lg"/>
          </div>
        )}

        {base64 && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium text-slate-300">Base64 String</h3>
              <button onClick={copyToClipboard} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                Copy
              </button>
            </div>
            <textarea value={base64} readOnly className="w-full rounded-lg border border-white/10 bg-slate-900/60 px-4 py-3 font-mono text-xs text-white min-h-[200px]"/>
          </div>
        )}
      </div>
    </section>
  );
}
