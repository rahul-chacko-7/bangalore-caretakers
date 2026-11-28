import { Phone, Mail, MapPin, Clock, ShieldCheck, MessageSquare } from 'lucide-react';
import SEO from '../components/SEO';
import FAQSection from '../components/FAQSection';
import { GENERAL_INFO } from '../data/keywordsData';

export default function ContactPage({ onOpenInquiry }) {
  return (
    <>
      <SEO
        title="Contact Bangalore Care Takers | +91 77605 06666"
        description="Contact Bangalore Care Takers for 24/7 Old Age Home admissions and Home Nursing inquiries across Bangalore. Phone: +91 77605 06666."
        canonicalPath="/contact-us"
      />

      <section className="bg-gradient-to-r from-brand-blue via-slate-900 to-teal-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Contact <span className="text-teal-400">Bangalore Care Takers</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Available 24 Hours a Day, 7 Days a Week for Immediate Senior Care & Nursing Support.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-4">
              <div className="p-3 bg-amber-500 text-slate-950 rounded-xl w-fit font-bold">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Care inquiries</h3>
              <p className="text-sm text-slate-700">Discuss admission requirements and nursing availability.</p>
              <a href={`tel:${GENERAL_INFO.phoneRaw}`} className="text-lg font-black text-slate-900 hover:underline block">
                {GENERAL_INFO.phone}
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-teal-50 border border-teal-200 space-y-4">
              <div className="p-3 bg-teal-600 text-white rounded-xl w-fit font-bold">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">WhatsApp Instant Connect</h3>
              <p className="text-sm text-slate-700">Ask about availability, fees and arranging a facility visit.</p>
              <a 
                href={`https://wa.me/${GENERAL_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-teal-800 hover:underline block"
              >
                Chat on WhatsApp →
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 space-y-4">
              <div className="p-3 bg-blue-600 text-white rounded-xl w-fit font-bold">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Headquarters Address</h3>
              <p className="text-sm text-slate-700">{GENERAL_INFO.address}</p>
              <span className="text-xs font-semibold text-blue-800">Serving all Bangalore Regions</span>
            </div>

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onOpenInquiry}
              className="btn-primary py-4 px-8 text-base font-bold"
            >
              Open 24/7 Direct Inquiry Form
            </button>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-8 text-left">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">Visiting our Kothanur home</h2>
              <p className="text-slate-700 leading-relaxed">Families are welcome to see the rooms, meet the staff and look at the meals before deciding. Please call first so a senior team member is free to show you around and answer questions about your parent's needs.</p>
              <p className="text-slate-700 leading-relaxed">We are in Kothanur, North Bangalore, on Doddagubbi Road. Nearby areas include Hennur, Kalyan Nagar, Thanisandra, Hebbal and Yelahanka.</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Bangalore+Care+Takers+Kothanur+560077" target="_blank" rel="noopener noreferrer" className="inline-block text-teal-700 font-semibold underline">Open directions in Google Maps</a>
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-900">What to share when you call</h2>
              <ul className="list-disc pl-5 space-y-2 text-slate-700">
                <li>Age and main health conditions of the person needing care</li>
                <li>Help needed each day: bathing, walking, feeding, medicines, nursing tasks</li>
                <li>Whether you want care at home or a stay in our care home</li>
                <li>Your area in Bangalore and when care should start</li>
                <li>Recent discharge summary or prescriptions, if you have them</li>
              </ul>
              <p className="text-slate-700">Phone lines are open 24/7 for urgent care needs.</p>
            </div>
          </div>
        </div>
      </section>
      <FAQSection faqs={[
        { q: 'Can I visit before admitting my parent?', a: 'Yes. Call 77605 06666 to arrange a visit to our Kothanur home and meet the staff first.' },
        { q: 'Do you provide care at home as well?', a: 'Yes. We send trained caretakers and nurses to homes across Bangalore in 8, 12 and 24-hour shifts.' },
        { q: 'How fast can care start?', a: 'It depends on the care needed and staff availability. Call us with the details and we will tell you the earliest start date.' },
        { q: 'Where exactly are you located?', a: '206, BCT Nagar, Athmavidyanagar Layout, Kothanur Post, Doddagubbi Road, Bengaluru 560077.' },
      ]} />
    </>
  );
}
