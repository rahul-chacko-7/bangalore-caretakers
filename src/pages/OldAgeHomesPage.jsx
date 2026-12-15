import { Link } from 'react-router-dom';
import { Phone, ShieldCheck, Heart, Stethoscope, CheckCircle, Building } from 'lucide-react';
import SEO from '../components/SEO';
import RelatedLinks from '../components/RelatedLinks';
import TrustBadges from '../components/TrustBadges';
import FAQSection from '../components/FAQSection';
import ComparisonTable from '../components/ComparisonTable';
import { GENERAL_INFO } from '../data/keywordsData';
import ServiceDetails from '../components/ServiceDetails';

export default function OldAgeHomesPage({ onOpenInquiry }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": { "@id": "https://bangalorecaretakers.in/#business" },
    "name": "Best Old Age Homes in Bangalore with Medical Care - Bangalore Care Takers",
    "description": "Looking for the best Old Age Homes in Bangalore? Bangalore Care Takers provides 24/7 doctor-supervised senior living homes with medical facilities and nursing care.",
    "telephone": "+917760506666",
    "image": "https://bangalorecaretakers.in/assets/old-age-home-room.jpg"
  };

  const oldAgeFaqs = [
    {
      q: "What medical facilities are available in Bangalore Care Takers Old Age Homes?",
      a: "Our old age homes in Bangalore are equipped with 24/7 registered nursing staff, daily doctor visits, oxygen concentrators, vitals monitoring, wheelchair support, and rapid emergency ambulance escalation."
    },
    {
      q: "What is the monthly fee for Old Age Homes in Bangalore?",
      a: "Monthly charges vary depending on the level of care required (independent senior living vs 24/7 bedridden nursing care) and room preference (single occupancy vs twin sharing). Contact us for a transparent, customized fee brochure."
    },
    {
      q: "Are short-term stays allowed for post-surgery recovery or temporary family travel?",
      a: "Yes! We offer flexible short-term stay plans (weekly or monthly) as well as long-term residential senior care."
    },
    {
      q: "How do you handle dietary and food requirements for elderly residents?",
      a: "We provide 4 freshly prepared, hygienic, vegetarian/non-vegetarian meals daily formulated according to physician guidelines (diabetic-friendly, low-sodium, soft/pureed diets)."
    },
    {
      q: "Can we visit the facility before admission?",
      a: "Yes. Families are welcome to visit the Kothanur facility, inspect rooms, hygiene and meals, meet the team and discuss the care plan before deciding."
    },
    {
      q: "Do you accept bedridden and dementia residents?",
      a: "Yes. We support bedridden, dementia, Alzheimer’s, Parkinson’s and post-surgery residents. The level of nursing is agreed in the care plan."
    },
    {
      q: "How does admission work?",
      a: "Call with the senior’s health condition, the care team assesses nursing and personal-care needs, you visit and review the care plan, then the admission date is confirmed once the room, documents and plan are agreed."
    },
    {
      q: "How do families abroad stay informed?",
      a: "The care team shares regular updates by phone and contacts the family when health needs change."
    }
  ];

  return (
    <>
      <SEO
        title="Old Age Home with Medical Facilities in Bangalore"
        description="Residential elderly care in Kothanur, Bangalore with 24/7 nursing, dementia support and doctor coordination. See typical monthly fees and book a facility visit."
        keywords={[
          "Old Age Homes in Bangalore",
          "Old Age Home Bangalore",
          "Best Old Age Homes in Bangalore",
          "Good Old Age Homes in Bangalore",
          "Old Age Home Care Services in Bangalore",
          "Old Age Home with Medical Care",
          "Old Age Home with Medical Facilities",
          "Old Age Home with Nursing Care",
          "24/7 Elderly Care",
          "List of Old Age Homes in Bangalore"
        ]}
        canonicalPath="/old-age-homes-bangalore"
        schemaData={schema}
      />

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-brand-blue to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 text-xs font-semibold">
            <Building className="w-4 h-4" /> Residential senior-care option
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            <span className="text-amber-400">Old Age Home with Medical Facilities</span> and 24/7 Nursing Care in Bangalore
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Searching for reliable, medical-assisted <strong className="text-white">Old Age Home Care Services in Bangalore</strong>? Our Kothanur facility offers a peaceful residential setting with 24/7 nursing supervision, doctor coordination, customised meals and emergency escalation support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onOpenInquiry}
              className="btn-primary py-4 px-6 text-base font-bold shadow-lg"
            >
              Check Available Rooms & Fees
            </button>
            <a
              href={`tel:${GENERAL_INFO.phoneRaw}`}
              className="btn-phone py-4 px-6 text-base font-bold flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Helpline (+91 77605 06666)
            </a>
          </div>
          <p className="text-sm text-slate-300">
            Typical monthly fees by room type and care level are in our{' '}
            <Link to="/blog/cost-of-old-age-homes-in-bangalore-2026-price-guide" className="underline font-semibold text-white">old age home cost guide for Bangalore</Link>.
          </p>
        </div>
      </section>

      <TrustBadges />

      {/* Real Facility Showcase Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Inside Our Bangalore Senior Living Facilities
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Clean, air-conditioned rooms, medical beds, wheelchair support, and hygienic physician-approved meals.
            </p>
          </div>

          {/* Real Photo Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 text-white space-y-4">
              <img
                src="/assets/old-age-home-room.webp"
                alt="Bangalore Care Takers Old Age Home Room with Medical Beds"
                width="600"
                height="400"
                loading="lazy"
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Medical Room Amenities</span>
                <h3 className="text-xl font-bold">24/7 Equipped Medical Beds & Wheelchair Support</h3>
                <p className="text-sm text-slate-300">
                  Fully furnished single and twin sharing rooms equipped with adjustable medical beds, IV stands, grab rails, anti-skid floors, and emergency nurse call buttons.
                </p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 text-white space-y-4">
              <img
                src="/assets/senior-healthy-meal.webp"
                alt="Nutritious Senior Diet Meals at Bangalore Care Takers"
                width="600"
                height="400"
                loading="lazy"
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-2">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">Hygienic Dining</span>
                <h3 className="text-xl font-bold">Dietitian-Approved Nutritious Meal Plans</h3>
                <p className="text-sm text-slate-300">
                  4 freshly prepared meals served daily tailored to individual health conditions including diabetic, low-sodium, soft, and pureed dietary requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Core Features & Medical Facilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-teal-600 text-white rounded-xl w-fit">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">24/7 Medical & Nursing Care</h3>
              <p className="text-sm text-slate-600">
                On-duty registered nurses monitor blood pressure, sugar levels, medication schedules, and vitals around the clock.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-amber-600 text-white rounded-xl w-fit">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Personalized Senior Nutrition</h3>
              <p className="text-sm text-slate-600">
                Freshly prepared, dietitian-crafted meals suited for diabetic, cardiac, and pureed meal requirements.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
              <div className="p-3 bg-emerald-600 text-white rounded-xl w-fit">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Emergency Escalation</h3>
              <p className="text-sm text-slate-600">
                Direct tie-ups with leading super-specialty hospitals in Bangalore for zero-delay emergency admissions.
              </p>
            </div>
          </div>

        </div>
      </section>

      <ServiceDetails service="old-age-homes" />
      <ComparisonTable id="compare-heading" title="Old age home or care at home: how they compare"
        intro="Families in Bangalore usually choose between a residential care home and a caretaker or nurse at home. This is how the two compare for most seniors."
        head={['', 'Old age home (Kothanur)', 'Caretaker or nurse at home']}
        rows={[
          ['Staff at night', 'Staff on duty every night', 'Only with a night or 24-hour shift'],
          ['Meals, laundry, cleaning', 'Included in the stay', 'Arranged by the family'],
          ['Company', 'Other residents and daily activities', 'Family and the caretaker'],
          ['Nursing tasks', 'Nurses available for injections, wounds, catheter and tube care', 'A nurse must be booked separately'],
          ['Family workload', 'Visits and coordination', 'Managing staff, supplies and the house'],
          ['Typical cost', 'Depends on room and care level; ask for a written quote', '₹15,000–₹60,000 a month for a caretaker, by hours'],
        ]}
        note="Caretaker charges are Bangalore Care Takers' typical monthly ranges for 8–10, 12 and 24-hour shifts. Care home fees are quoted after an assessment." />
      <RelatedLinks links={[['/best-old-age-home-services-in-bangalore', 'How to compare old age homes'], ['/care-guides/affordable-free-old-age-homes-bangalore', 'Affordable and free old age homes'], ["/dementia-alzheimers-care-bangalore", "Dementia & Alzheimer's care"], ["/parkinsons-care-bangalore", "Parkinson's care"], ['/diabetic-care-bangalore', 'Diabetic care'], ['/assisted-living-senior-care-bangalore', 'Assisted living & retirement'], ['/palliative-cancer-care-bangalore', 'Palliative & cancer care']]} />
      <FAQSection faqs={oldAgeFaqs} title="Old Age Homes in Bangalore - Frequently Asked Questions" />
    </>
  );
}
