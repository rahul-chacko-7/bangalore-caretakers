import { Briefcase } from 'lucide-react';
import SEO from '../components/SEO';
import { GENERAL_INFO } from '../data/keywordsData';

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
    </>
  );
}
