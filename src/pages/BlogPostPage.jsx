import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import NotFoundPage from './NotFoundPage';
import { BLOG_POSTS, imageAlt } from '../data/blogData';
import { GENERAL_INFO } from '../data/keywordsData';
import { COVERAGE_PAGES } from '../data/coveragePages';

// Three related reads per post: posts sharing the most keyword words first,
// so every guide is linked from several others.
const WORDS = (p) => new Set(p.keywords.join(' ').toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !['bangalore', 'care', 'home', 'elderly'].includes(w)));
function relatedPosts(post) {
  const mine = WORDS(post);
  return BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .map((p, i) => ({ p, score: [...WORDS(p)].filter((w) => mine.has(w)).length * 100 - i }))
    .sort((a, b) => b.score - a.score).slice(0, 3).map((x) => x.p);
}
import { Calendar, Clock, User, ArrowLeft, PhoneCall, ShieldCheck, CheckCircle2 } from 'lucide-react';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
// "September 15, 2026" -> "2026-09-15" without timezone shifts.
function isoDate(text) {
  const match = /([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/.exec(text || '');
  if (!match) return undefined;
  const month = MONTHS.indexOf(match[1].toLowerCase()) + 1;
  return month ? `${match[3]}-${String(month).padStart(2, '0')}-${match[2].padStart(2, '0')}` : undefined;
}

export default function BlogPostPage({ onOpenInquiry }) {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) return <NotFoundPage />;


  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.metaDescription,
    "image": `https://bangalorecaretakers.in${post.image}`,
    "author": {
      "@type": "Organization",
      "@id": "https://bangalorecaretakers.in/#business",
      "name": "Bangalore Care Takers"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Bangalore Care Takers",
      "url": "https://bangalorecaretakers.in"
    },
    "datePublished": isoDate(post.date),
    "dateModified": "2026-11-28",
    "mainEntityOfPage": `https://bangalorecaretakers.in/blog/${post.slug}`
  };


  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO 
        title={post.metaTitle.length <= 36 ? `${post.metaTitle} | Bangalore Care Takers` : post.metaTitle}
        description={post.metaDescription}
        keywords={post.keywords}
        canonicalPath={`/blog/${post.slug}`}
        schemaData={post.faq?.length ? [articleSchema, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] : articleSchema} image={`https://bangalorecaretakers.in${post.image}`}
      />

      {/* Article Header */}
      <header className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/blog" className="inline-flex items-center text-teal-400 text-sm font-semibold mb-6 hover:underline">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Senior Care Guides
          </Link>
          <span className="block bg-teal-800/80 text-teal-200 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-4">
            {post.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white mb-4 leading-snug">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-slate-300 text-xs md:text-sm pt-4 border-t border-slate-800">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-teal-400" /> {post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-teal-400" /> {post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-teal-400" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-slate-200/80 mb-10">
          <div className="rounded-xl overflow-hidden mb-8 max-h-[400px]">
            <img 
              src={post.image} 
              alt={imageAlt(post)} 
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Article HTML Content */}
          <div 
            className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-a:text-teal-700 hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* FAQs section if available */}
          {post.faq && post.faq.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {post.faq.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      {item.question}
                    </h4>
                    <p className="text-slate-600 text-sm pl-7">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Floating Helpline Banner */}
        <div className="bg-gradient-to-r from-teal-800 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
              <ShieldCheck className="w-4 h-4" /> Trusted Elder Care Specialists
            </span>
            <h3 className="text-xl font-bold text-white mb-1">Need Elder Care Assistance in Bangalore?</h3>
            <p className="text-slate-300 text-sm">Speak with our registered nursing supervisor for immediate consultation.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button 
              onClick={onOpenInquiry}
              className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold px-6 py-3 rounded-xl shadow text-center text-sm whitespace-nowrap"
            >
              Request Free Consultation
            </button>
            <a 
              href={`tel:${GENERAL_INFO.phoneRaw}`}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl border border-white/20 flex items-center justify-center gap-2 text-sm whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-teal-300" /> Call {GENERAL_INFO.phone}
            </a>
          </div>
        </div>
        <section className="mt-12" aria-labelledby="related-reads-heading">
          <h2 id="related-reads-heading" className="text-2xl font-extrabold text-slate-900 mb-4">Related guides</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {relatedPosts(post).map((p) => (
              <li key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-5">
                <Link to={`/blog/${p.slug}`} className="font-bold text-slate-900 hover:text-teal-700">{p.title}</Link>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt.slice(0, 110)}…</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link to="/blog" className="font-bold text-teal-700 underline">All care guides</Link>
            {' · '}
            {Object.entries(COVERAGE_PAGES).map(([slug, g], i) => (
              <span key={slug}>{i ? ' · ' : ''}<Link to={`/care-guides/${slug}`} className="font-bold text-teal-700 underline">{g.heading}</Link></span>
            ))}
          </p>
        </section>
      </main>
    </div>
  );
}
