export const suggestedPrompts = [
  'Which university suits me best?',
  'Compare these courses',
  'Show scholarship options',
  'What are my chances at MIT?',
];

export const initialAiMessage =
  "Hi, I'm Aria, your AI counselor. I've reviewed your profile and lined up some strong options. What would you like to explore first?";

// Ported 1:1 from the prototype's keyword-matching `reply()` mock responder.
export function ariaReply(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('suit') || t.includes('best') || t.includes('fit')) {
    return "Based on your profile — a Masters in Computer Science, open to North America, scholarship preferred — University of Toronto is your strongest match at 96%. ETH Zürich (94%) is a close second if you'd consider Europe, and it has near-zero tuition.";
  }
  if (t.includes('compare')) {
    return 'Sure! MSc Computer Science (Toronto) runs 2 years at $44K/yr with broad AI roles. MSc Data Science (Imperial) is a faster 1-year track at $46K/yr. Want speed and the UK? Imperial. Want research depth and scholarships? Toronto.';
  }
  if (t.includes('scholar')) {
    return '5 of your matches offer scholarships you may qualify for. Top picks: University of Toronto (Lester B. Pearson — full ride), ETH Zürich (ESOP) and NUS (ASEAN award). Want me to shortlist these for you?';
  }
  if (t.includes('mit') || t.includes('chance')) {
    return "MIT is a reach at 85% — your GPA of 3.4 is below their typical 3.8+, but strong research experience and recommendations can offset that. I'd apply alongside 2–3 high-probability matches like Toronto and NUS.";
  }
  return "Great question! Tell me what matters most — budget, location, or course ranking — and I'll tailor a few options for you.";
}
