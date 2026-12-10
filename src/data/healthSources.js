// Independent references shown under care pages (checked December 2026).
const WHO = (slug, label) => ({ url: `https://www.who.int/news-room/fact-sheets/detail/${slug}`, label: `World Health Organization: ${label} fact sheet` });
export const HEALTH_SOURCES = {
  dementia: [WHO('dementia', 'Dementia')],
  parkinsons: [WHO('parkinson-disease', "Parkinson's disease")],
  diabetes: [WHO('diabetes', 'Diabetes')],
  palliative: [WHO('palliative-care', 'Palliative care')],
  stroke: [{ url: 'https://www.nhs.uk/conditions/stroke/symptoms/', label: 'NHS: Stroke symptoms (the FAST test)' }],
  ageing: [WHO('ageing-and-health', 'Ageing and health')],
};
