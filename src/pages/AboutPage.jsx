import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, ClipboardCheck, Users, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { GENERAL_INFO } from '../data/keywordsData';

export default function AboutPage({ onOpenInquiry }) {
  return (
    <>
      <SEO title="About Bangalore Care Takers | Senior Care in Kothanur" description="How Bangalore Care Takers plans senior care, home nursing and residential care from Kothanur, Bengaluru, with written care plans and facility visits." canonicalPath="/about-bangalore-caretakers" />
      <section className="bg-gradient-to-b from-brand-blue via-slate-900 to-slate-950 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-300">About the care team</p>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black leading-tight">About Bangalore Care Takers</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">Bangalore Care Takers helps families discuss residential senior care, home nursing, assisted living, dementia support, palliative care and recovery needs in Bengaluru. The residential facility address is in Kothanur; home-care availability depends on the person’s needs, location and current staffing.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3"><button onClick={onOpenInquiry} className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 font-bold">Discuss a care plan <ArrowRight className="w-4 h-4" /></button><a href={`tel:${GENERAL_INFO.phoneRaw}`} className="btn-phone inline-flex items-center justify-center gap-2 px-6 py-3 font-bold"><Phone className="w-4 h-4" /> {GENERAL_INFO.phone}</a></div>
        </div>
      </section>
      <main className="py-16 bg-white"><div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-label="What families can verify">
          {[[MapPin, 'Location and visits', 'The residential address is 206, BCT Nagar, Athmavidyanagar Layout, Kothanur Post, Bengaluru 560077. Arrange a visit and confirm the current room, staffing and facility details before admission.'], [ClipboardCheck, 'Written care scope', 'Ask for the current inclusions, exclusions, shift pattern, equipment, meals, visiting rules, emergency escalation and charges in writing.'], [Users, 'Care-team questions', 'Ask which role is assigned, what training and supervision apply, who coordinates with the family and how replacement or escalation is handled.']].map(([Icon, title, text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6"><Icon className="w-7 h-7 text-teal-700" aria-hidden="true" /><h2 className="mt-4 text-xl font-extrabold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p></article>)}
        </section>
        <section className="max-w-3xl space-y-3" aria-labelledby="facts-heading">
          <h2 id="facts-heading" className="text-2xl font-black text-slate-900">Bangalore Care Takers at a glance</h2>
          <dl className="grid sm:grid-cols-[12rem_1fr] gap-x-6 gap-y-2 text-slate-700">
            <dt className="font-bold text-slate-900">What we do</dt><dd>Residential elderly care home and home nursing / caretaker services</dd>
            <dt className="font-bold text-slate-900">Serving Bangalore since</dt><dd>2016</dd>
            <dt className="font-bold text-slate-900">Care staff</dt><dd>GNM, ANM and BSc Nursing professionals, supported by trained caregivers and attendants</dd>
            <dt className="font-bold text-slate-900">Care home location</dt><dd>206, BCT Nagar, Athmavidyanagar Layout, Kothanur Post, Doddagubbi Road, Bengaluru 560077</dd>
            <dt className="font-bold text-slate-900">Home care area</dt><dd>Across Bangalore</dd>
            <dt className="font-bold text-slate-900">Availability</dt><dd>Phone lines open 24/7; staff on duty round the clock at the care home</dd>
            <dt className="font-bold text-slate-900">Google rating</dt><dd>4.9 out of 5 from 757 Google reviews (checked December 2026) — <a className="font-bold text-teal-700 underline" href="https://maps.google.com/?cid=2967591186352388120" target="_blank" rel="noopener noreferrer">read them on Google</a></dd>
            <dt className="font-bold text-slate-900">Main services</dt><dd>Old age home, dementia and Alzheimer's care, Parkinson's care, palliative care, stroke and paralysis care, bedridden care, home nursing, caretakers at home, post-surgery care, specialised nursing (tracheostomy, catheter, feeding tube, wound, oxygen)</dd>
            <dt className="font-bold text-slate-900">Contact</dt><dd>+91 77605 06666 · info@bangalorecaretakers.in</dd>
          </dl>
        </section>
        <section className="max-w-3xl space-y-4" aria-labelledby="who-heading">
          <h2 id="who-heading" className="text-2xl font-black text-slate-900">Who we are</h2>
          <p className="text-slate-700 leading-relaxed">Bangalore Care Takers looks after older adults and people who need daily or nursing support. We run a residential care home in Kothanur, North Bangalore, and send trained caretakers and nurses to families' homes across the city.</p>
          <p className="text-slate-700 leading-relaxed">Families usually come to us at a hard moment: after a hospital discharge, when memory loss makes home unsafe, or when the person caring for a parent can no longer manage alone. Our job is to make that next step clear, safe and humane.</p>
          <h2 className="text-2xl font-black text-slate-900 pt-4">Who we care for</h2>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>Seniors who need company, meals and supervision</li>
            <li>People living with dementia, Alzheimer's or Parkinson's</li>
            <li>Bedridden patients, and people recovering from stroke or surgery</li>
            <li>Patients who need nursing care: tracheostomy, feeding tube, catheter, wound or oxygen care</li>
            <li>People with serious illness who need palliative, comfort-focused care</li>
            <li>Adults with physical or intellectual disabilities who need long-term residential care</li>
          </ul>
          <h2 className="text-2xl font-black text-slate-900 pt-4">How care starts</h2>
          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
            <li><strong>Talk to us.</strong> Call 77605 06666 with the person's age, health conditions and the help needed.</li>
            <li><strong>Assessment.</strong> We review reports, mobility, diet and medicines, at home or during a visit to Kothanur.</li>
            <li><strong>Written plan.</strong> You receive the duties, shift timing and monthly fee in writing before care begins.</li>
            <li><strong>Care and review.</strong> We stay in touch with the family and adjust the plan as health changes.</li>
          </ol>
          <h2 className="text-2xl font-black text-slate-900 pt-4">Training our caregivers</h2>
          <p className="text-slate-700 leading-relaxed">We also run a <Link className="font-bold text-teal-700 underline" to="/care-giver-training-center-in-bangalore">caregiver training centre</Link> in Bangalore, and we regularly hire caretakers and nurses through our <Link className="font-bold text-teal-700 underline" to="/caretaker-nursing-jobs-bangalore">jobs page</Link>.</p>
        </section>
        <section className="max-w-3xl" aria-labelledby="trust-heading"><div className="flex items-start gap-4"><ShieldCheck className="w-7 h-7 text-emerald-700 shrink-0" aria-hidden="true" /><div><h2 id="trust-heading" className="text-2xl font-black text-slate-900">Choose care using verifiable details</h2><p className="mt-3 text-slate-600 leading-relaxed">Care information on this website is general guidance for an enquiry. It is not a diagnosis, emergency service or promise of admission. Families should confirm clinical suitability with the treating clinician and the care team, then visit the facility and review the written plan before deciding.</p><p className="mt-3 text-slate-600 leading-relaxed">For privacy, consent, enquiry handling and service terms, read the <Link className="font-bold text-teal-700 underline" to="/privacy-policy">Privacy Policy</Link> and <Link className="font-bold text-teal-700 underline" to="/terms-of-service">Terms of Service</Link>.</p></div></div></section>
        <section className="rounded-2xl border border-teal-200 bg-teal-50 p-6" aria-labelledby="service-links-heading"><h2 id="service-links-heading" className="text-xl font-extrabold text-slate-900">Explore care options</h2><div className="mt-4 flex flex-wrap gap-3 text-sm font-bold"><Link className="rounded-lg bg-white px-4 py-2 text-teal-800" to="/old-age-homes-bangalore">Residential senior care</Link><Link className="rounded-lg bg-white px-4 py-2 text-teal-800" to="/home-nursing-services-bangalore">Home nursing</Link><Link className="rounded-lg bg-white px-4 py-2 text-teal-800" to="/dementia-alzheimers-care-bangalore">Dementia care</Link><Link className="rounded-lg bg-white px-4 py-2 text-teal-800" to="/contact-us">Contact the team</Link></div></section>
      </div></main>
    </>
  );
}
