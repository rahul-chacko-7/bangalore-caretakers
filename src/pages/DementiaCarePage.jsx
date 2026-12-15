import { Phone, Brain, ShieldCheck, Heart, UserCheck, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';
import RelatedLinks from '../components/RelatedLinks';
import TrustBadges from '../components/TrustBadges';
import FAQSection from '../components/FAQSection';
import Sources from '../components/Sources';
import { HEALTH_SOURCES } from '../data/healthSources';
import { GENERAL_INFO } from '../data/keywordsData';
import ServiceDetails from '../components/ServiceDetails';

export default function DementiaCarePage({ onOpenInquiry }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": { "@id": "https://bangalorecaretakers.in/#business" },
    "name": "Dementia & Alzheimer's Care Homes Bangalore - Bangalore Care Takers",
    "description": "Specialized Dementia Care Homes and Home Caretakers in Bangalore for Alzheimer's and Parkinson's patients. Safe 24/7 memory care facilities.",
    "telephone": "+917760506666"
  };

  const dementiaFaqs = [
    {
      q: "How do your Dementia Care Homes ensure patient safety and prevent wandering?",
      a: "Discuss supervision, wandering risks and individual support needs with our team. During a facility visit, ask to review access arrangements, mobility safety and the proposed staffing plan."
    },
    {
      q: "Can I get a specialized Dementia Caretaker at home in Bangalore?",
      a: "Yes. We deploy home caretakers specifically trained in cognitive orientation, gentle behavioral redirection, aggression management, and memory stimulation activities."
    },
    {
      q: "What conditions do you support in your memory care centers?",
      a: "We specialize in early, moderate, and advanced stages of Vascular Dementia, Alzheimer's Disease, Parkinson's Dementia, and Lewy Body Dementia."
    },
    {
      q: "Is dementia care at home or at your facility better?",
      a: "Home care suits early stages with a stable routine and family nearby. Residential care at our Kothanur facility suits people who wander, are restless at night or need supervision around the clock."
    },
    {
      q: "Do you care for people with Parkinson’s?",
      a: "Yes. We support mobility, fall-risk supervision, meals and medicine routines for people with Parkinson’s."
    },
    {
      q: "How do you keep the family involved?",
      a: "Families receive regular updates and are welcome to visit; changes in behaviour or health are shared promptly."
    },
    {
      q: "How much does dementia care cost?",
      a: "It depends on the stage and how much supervision is needed. You receive the fee in writing with the care plan; see our cost guide for typical ranges."
    }
  ];

  return (
    <>
      <SEO
        title="Dementia & Alzheimer's Care Home in Bangalore"
        description="Specialized Dementia Care Homes and Home Caretakers in Bangalore for Alzheimer's, Parkinson's & memory loss. Safe, compassionate 24/7 care."
        keywords={[
          "Dementia Care in Bangalore",
          "Alzheimer's Care in Bangalore",
          "Parkinson's Care in Bangalore",
          "Dementia Care Homes in Bangalore",
          "Dementia Care Centres in Bangalore",
          "Dementia Care Near Me",
          "Alzheimer's Care home",
          "Parkinson's Care Facilities Near Me"
        ]}
        canonicalPath="/dementia-alzheimers-care-bangalore"
        schemaData={schema}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-brand-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 text-xs font-semibold">
            <Brain className="w-4 h-4" /> SL #3 Priority Target Service
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Specialized <span className="text-amber-400">Dementia & Alzheimer's Care</span> in Bangalore
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Looking for compassionate <strong className="text-white">Dementia Care Homes in Bangalore</strong> or home attendants for <strong className="text-white">Alzheimer's Care</strong>? Our dedicated memory care centers and home staff provide 24/7 safety, patience, and dignified care for cognitive conditions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onOpenInquiry}
              className="btn-primary py-4 px-6 text-base font-bold shadow-lg"
            >
              Consult Memory Care Specialist
            </button>
            <a
              href={`tel:${GENERAL_INFO.phoneRaw}`}
              className="btn-phone py-4 px-6 text-base font-bold flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call 24/7 Line (+91 77605 06666)
            </a>
          </div>
        </div>
      </section>

      <TrustBadges />

      {/* Memory Care Pillars */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Expert Memory Care for Cognitive Conditions
            </h2>
            <p className="text-slate-600 text-base">
              Providing emotional stability, behavioral redirection, and safe physical environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-indigo-600 text-white rounded-xl w-fit">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Alzheimer's Care Homes</h3>
              <p className="text-sm text-slate-600">
                Specialized residential care centers with structured routines, sensory stimulation, and gentle assistance.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-teal-600 text-white rounded-xl w-fit">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Parkinson's Care Facilities</h3>
              <p className="text-sm text-slate-600">
                Focused mobility assistance, tremor management, fall prevention, and daily speech/physiotherapy exercises.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-amber-600 text-white rounded-xl w-fit">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">1-on-1 Home Memory Attendants</h3>
              <p className="text-sm text-slate-600">
                Trained caretakers who stay at home to manage agitation, sundowning symptoms, medication, and personal hygiene.
              </p>
            </div>
          </div>

        </div>
      </section>

      <ServiceDetails service="dementia" />
      <RelatedLinks links={[["/parkinsons-care-bangalore", "Parkinson's care"], ['/blog/dementia-home-care-guide-bangalore', 'Dementia home care guide'], ['/old-age-homes-bangalore', 'Old age home with medical facilities'], ['/caretaker-at-home-bangalore', 'Caretaker at home']]} />
      <FAQSection faqs={dementiaFaqs} title="Dementia & Alzheimer's Care - FAQ" />
      <Sources items={HEALTH_SOURCES.dementia} />
    </>
  );
}
