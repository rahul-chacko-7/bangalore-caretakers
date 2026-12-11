import { Briefcase } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { GENERAL_INFO } from '../data/keywordsData';
import FAQSection from '../components/FAQSection';

export default function JobsPage() {


  return (
    <>
      <SEO
        title="Care Taker & Nursing Jobs in Bangalore"
        description="Apply for Caretaker Jobs and Nursing Jobs in Bangalore. High salary, flexible shifts, food & accommodation provided. Call +91 77605 06666."
        keywords={[
          "Care Taker Jobs in Bangalore",
          "Nursing Jobs in Bangalore",
          "Female Nursing Jobs Bangalore",
          "Male Caretaker Jobs Bangalore",
          "Home Nurse Jobs Bangalore"
        ]}
        canonicalPath="/caretaker-nursing-jobs-bangalore"
      />

      <section className="bg-gradient-to-r from-brand-blue to-teal-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold">
            <Briefcase className="w-4 h-4" /> We Are Hiring 24/7
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Apply for <span className="text-amber-400">Care Taker Jobs</span> & Nursing Jobs in Bangalore
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Are you a trained male/female nurse or experienced elderly caretaker looking for immediate employment in Bangalore? Contact Bangalore Care Takers to discuss current vacancies, qualifications, duties, pay and accommodation arrangements.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 border-b pb-4">
              Apply by phone
            </h2>

              <div className="space-y-4 text-center">
                <p className="text-slate-700">Call our HR team to apply. Tell us the role you want, your experience and the area of Bangalore you live in.</p>
                <a href={`tel:${GENERAL_INFO.phoneRaw}`} className="btn-primary w-full py-3.5 font-bold text-base inline-flex items-center justify-center gap-2">Call {GENERAL_INFO.phone} to apply</a>
                <p className="text-sm text-slate-600">Roles: female and male nurses and caretakers, GNM / B.Sc registered nurses, dementia care attendants, and old age home staff.</p>
              </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>📞 Direct HR Contact: +91 77605 06666</span>
              <span>📍 Walk-in Interview Available Daily</span>
            </div>
          </div>

        </div>
      </section>
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-slate-900">Open roles</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li><strong>Caretakers (male and female):</strong> bathing, feeding, walking support, medicines on time and company for elderly and bedridden patients.</li>
              <li><strong>Home nurses (GNM, ANM, B.Sc Nursing):</strong> injections, wound dressing, catheter, feeding-tube and tracheostomy care at patients' homes.</li>
              <li><strong>Dementia care attendants:</strong> calm routines, safety and personal care for residents living with memory loss.</li>
              <li><strong>Care home staff:</strong> nursing and caregiving duty at our residential care home in Kothanur, North Bangalore.</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-slate-900">Shifts and places of work</h2>
            <p className="text-slate-700 leading-relaxed">Caretaker and nursing jobs in Bangalore are offered as 12-hour day or night shifts and 24-hour live-in duty. You may work at patients' homes across Bangalore or at our Kothanur care home. Tell us which shifts and areas suit you when you call.</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-slate-900">Training for new caregivers</h2>
            <p className="text-slate-700 leading-relaxed">New to elderly care? Our <Link className="font-bold text-teal-700 underline" to="/care-giver-training-center-in-bangalore">caregiver training centre</Link> teaches safe transfers, hygiene, feeding, bed-sore prevention and how to care for dementia and bedridden patients.</p>
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-slate-900">How to apply</h2>
            <ol className="list-decimal pl-5 space-y-2 text-slate-700">
              <li>Call {GENERAL_INFO.phone} and tell us the role, your qualification and experience.</li>
              <li>Come for an interview with your ID and certificates (nurses: registration and nursing certificate).</li>
              <li>Start with a supervised first assignment matched to your skills.</li>
            </ol>
          </div>
        </div>
      </section>
      <FAQSection faqs={[
        { q: 'Do you hire caretakers without nursing qualifications?', a: 'Yes. Caretaker roles focus on daily personal care; training is available for people new to elderly care.' },
        { q: 'Which nursing qualifications do you accept?', a: 'GNM, ANM and B.Sc Nursing. Bring your registration and certificates to the interview.' },
        { q: 'Are male and female caregivers both hired?', a: 'Yes. Families request both, so we hire male and female caretakers and nurses.' },
        { q: 'Where will I work?', a: "At patients' homes across Bangalore or at our care home in Kothanur, North Bangalore." },
      ]} title="Caretaker and nursing jobs - FAQ" />
    </>
  );
}
