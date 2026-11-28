import SEO from '../components/SEO';
import { GENERAL_INFO } from '../data/keywordsData';
export default function PolicyPage({ terms = false }) {
  const title = terms ? 'Terms of Service' : 'Privacy Policy';
  return <article className="max-w-3xl mx-auto px-6 py-16 space-y-6 text-slate-700">
    <SEO title={`${title} | Bangalore Care Takers`} description={terms ? 'Terms for using the Bangalore Care Takers website: how care inquiries work, what information we share, and how to contact us about care services.' : 'How Bangalore Care Takers handles information when you visit this website, call or email us, and how to contact us about your privacy.'} />
    <h1 className="text-4xl font-bold text-slate-900">{title}</h1>
    {terms ? <>
      <h2 className="text-xl font-bold">Website information</h2><p>This website describes care services and lets you contact our team. Content is general information and does not replace an individual medical assessment or advice from your treating clinician.</p>
      <h2 className="text-xl font-bold">Inquiries and applications</h2><p>Care and job enquiries are taken by phone. A call does not by itself confirm an admission, booking or employment offer.</p>
      <h2 className="text-xl font-bold">Care plans and availability</h2><p>Confirm staff availability, qualifications, facilities, fees, inclusions and any care arrangements directly with the team before making a decision. An individual service agreement governs any agreed care services.</p>
      <h2 className="text-xl font-bold">Urgent medical needs</h2><p>For a medical emergency, contact local emergency services or your treating hospital. Our phone line is not an emergency dispatch service.</p>
    </> : <>
      <h2 className="text-xl font-bold">Information you share</h2><p>This website has no enquiry or job forms and does not collect personal details. When you call or email us, our team receives only what you choose to share. Website visits are measured with Google Analytics.</p>
      <h2 className="text-xl font-bold">Site operation and external links</h2><p>Your browser may cache public site files to make later visits faster. Hosting and external services may process technical request information. External links, such as Google reviews, are governed by those services' policies.</p>
      <h2 className="text-xl font-bold">Questions about your information</h2><p>Contact us to ask how details received by our team are used, or to request correction or deletion. Requirements relating to care records or other applicable obligations may affect a request.</p>
    </>}
    <h2 className="text-xl font-bold">Contact</h2><p>{GENERAL_INFO.address}</p><a className="block underline" href={`mailto:${GENERAL_INFO.email}`}>{GENERAL_INFO.email}</a><a className="block underline" href={`tel:${GENERAL_INFO.phoneRaw}`}>{GENERAL_INFO.phone}</a>
  </article>;
}
