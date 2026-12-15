import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart, Shield, ChevronRight } from 'lucide-react';
import { GENERAL_INFO } from '../data/keywordsData';
import { SERVICE_CATEGORIES, LOCATIONS, COMPANY_PAGES, SERVICES_HUB, GUIDES_HUB } from '../data/siteStructure';

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-white font-bold text-sm mb-3 border-l-4 border-teal-500 pl-3">{title}</h3>
      <ul className="space-y-1.5 text-sm">
        {links.map(link => (
          <li key={link.path}>
            <Link to={link.path} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <ChevronRight className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" /> {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ onOpenInquiry }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: About & Trust */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/site-logo.webp" 
                alt="Bangalore Care Takers Logo" 
                width="299"
                height="52"
                className="h-10 w-auto bg-white p-1 rounded-lg"
              />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Bangalore Care Takers provides elderly care, old age home, home nursing, assisted living and palliative-care enquiries in Bengaluru. Families can discuss current staffing, facilities and care requirements with the team.
            </p>

            <div className="pt-2">
              <button 
                onClick={onOpenInquiry}
                className="btn-primary py-2.5 px-4 text-xs font-bold"
              >
                Discuss care availability
              </button>
            </div>
          </div>

          {/* Cols 2-3: services by category, areas, guides and company pages (src/data/siteStructure.js) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SERVICE_CATEGORIES.map(category => (
              <FooterColumn key={category.id} title={category.name} links={category.pages} />
            ))}
            <FooterColumn
              title={LOCATIONS.name}
              links={LOCATIONS.pages.map(page => ({ path: page.path, name: `Elderly care in ${page.name}` }))}
            />
            <FooterColumn
              title="Guides & company"
              links={[
                { path: SERVICES_HUB.path, name: 'All services' },
                { path: GUIDES_HUB.path, name: 'Senior care guides' },
                ...COMPANY_PAGES.filter(page => !['/privacy-policy', '/terms-of-service'].includes(page.path)),
              ]}
            />
          </div>

          {/* Col 4: Contact & Hotline */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base mb-4 border-l-4 border-emerald-500 pl-3">
              24/7 Helpline & Address
            </h3>

            <div className="space-y-3 text-sm">
              <a 
                href={`tel:${GENERAL_INFO.phoneRaw}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold hover:bg-amber-500/20 transition-colors"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                <div>
                  <span className="block text-[10px] text-amber-200 uppercase tracking-wider font-normal">Call the care team</span>
                  <span>{GENERAL_INFO.phone}</span>
                </div>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <span>{GENERAL_INFO.address}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                <span>{GENERAL_INFO.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Bangalore Care Takers. All Rights Reserved. Care information and availability: contact our team.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-slate-400">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
