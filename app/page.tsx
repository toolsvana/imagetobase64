import type { Metadata } from 'next';
import ImageToBase64Tool from './components/ImageToBase64Tool';

export const metadata: Metadata = {
  title: 'Image to Base64 Converter — Convert Images to Base64 Online',
  description: 'Convert images to Base64 encoded strings instantly. Perfect for embedding images in HTML, CSS, or JSON.',
  keywords: 'image to base64, base64 encoder, image encoder, base64 converter',
};

const featurePillars = [
  { title: 'Multiple formats', description: 'Support for PNG, JPG, GIF, WebP, and other image formats.' },
  { title: 'Instant conversion', description: 'Convert images to Base64 strings in seconds with live preview.' },
  { title: 'Privacy-first', description: 'All conversion happens in your browser. Images never leave your device.' },
];

const seoContent = [
  {
    title: 'Why convert images to Base64',
    body: [
      'Base64 encoding converts binary image data into ASCII text strings. This text representation allows images to embed directly in HTML, CSS, and JSON files. Embedded images eliminate separate HTTP requests, potentially improving page load performance for small images.',
      'Email templates require Base64 encoded images. Many email clients block external image loading for security. Embedding images as Base64 ensures they display without user interaction. This improves email appearance and user experience.',
      'Single-file HTML documents benefit from Base64 images. When creating portable HTML files or offline documentation, embedded images keep everything in one file. Recipients can open the file without needing separate image files.',
      'API responses sometimes include image data. REST APIs returning image data often use Base64 encoding. This allows JSON responses to include image content without binary data handling. Base64 simplifies image transmission in text-based protocols.',
      'CSS background images can use Base64 data URIs. Small icons and logos embedded in CSS reduce HTTP requests. This technique works well for critical above-the-fold images. However, Base64 increases file size by approximately 33%.',
    ],
  },
  {
    title: 'Understanding Base64 encoding',
    body: [
      'Base64 represents binary data using 64 ASCII characters. The character set includes A-Z, a-z, 0-9, plus (+), and slash (/). Padding uses equals signs (=) to ensure proper length. This encoding makes binary data safe for text-based transmission.',
      'Image to Base64 conversion increases file size. Base64 encoding expands data by approximately 33%. A 100KB image becomes roughly 133KB when Base64 encoded. This size increase is the tradeoff for text representation.',
      'Data URIs use Base64 for inline images. The format is data:image/png;base64,[encoded string]. Browsers decode this URI and display the image. Data URIs work in HTML img tags, CSS backgrounds, and JavaScript.',
      'Base64 encoding is not encryption. Anyone can decode Base64 strings back to original images. Base64 provides data representation, not security. Use encryption if image confidentiality is required.',
      'Different image formats produce different Base64 lengths. PNG images with transparency encode larger than JPG. WebP often produces smaller Base64 strings than PNG or JPG. Choose image format based on quality and size requirements.',
    ],
  },
  {
    title: 'Common image to Base64 use cases',
    body: [
      'Email signature images use Base64 encoding. Email clients often block external images. Using an [Image to Base64] converter ensures signature images always display. This maintains professional appearance across email clients.',
      'Favicon embedding uses Base64 in HTML. Small site icons can embed directly in HTML head sections. This eliminates a separate favicon.ico request. Base64 favicons work well for simple, small icons.',
      'Mobile app development uses Base64 for bundled images. Apps can include small images as Base64 strings in configuration files. This simplifies asset management and reduces file count. Critical UI elements benefit from this approach.',
      'PDF generation includes Base64 encoded images. Libraries generating PDFs often accept Base64 image data. This simplifies image handling in server-side PDF creation. Base64 eliminates temporary file management.',
      'Testing and prototyping benefit from Base64 images. Developers can create self-contained HTML demos. No image hosting or file management needed. Base64 images make sharing prototypes simple.',
    ],
  },
  {
    title: 'Best practices for Base64 images',
    body: [
      'Use Base64 for small images only. Large images create massive Base64 strings. Files over 10KB should typically use standard image tags. Base64 works best for icons, logos, and small graphics.',
      'Optimize images before Base64 conversion. Compress and resize images to minimum required size. Smaller source images produce shorter Base64 strings. This minimizes the size penalty of Base64 encoding.',
      'Consider caching implications. Base64 images in CSS or HTML cannot be cached separately. Browsers must download the entire file even if only the image changed. External images allow better caching control.',
      'Test across browsers and email clients. Some older systems have Base64 size limits. Verify Base64 images display correctly in target environments. Email clients especially vary in Base64 support.',
      'Document Base64 usage in code. Base64 strings are unreadable. Add comments explaining what image the string represents. This helps future maintenance and debugging.',
    ],
  },
];

const faqs = [
  { question: 'What is the maximum image size?', answer: 'While technically unlimited, keep images under 1-2MB for practical use. Large Base64 strings can cause performance issues in browsers and editors.' },
  { question: 'Can I convert Base64 back to an image?', answer: 'Yes. This tool converts images to Base64. For the reverse, you need a Base64 to Image decoder tool.' },
  { question: 'Why is the Base64 string so long?', answer: 'Base64 encoding increases size by about 33%. A 100KB image becomes approximately 133KB as Base64. This is normal.' },
  { question: 'Does Base64 work in all browsers?', answer: 'Yes. Modern browsers fully support Base64 data URIs. Very old browsers may have size limits, but current browsers handle Base64 images well.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Image to Base64 Converter</a>
            <p className="text-sm text-slate-400">Convert images to Base64</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <ImageToBase64Tool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Image to Base64\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Image to Base64]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/image-to-base64" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Image to Base64</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
