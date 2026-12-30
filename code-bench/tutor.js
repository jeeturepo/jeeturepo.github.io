// The message a learner copies for an AI: a tutor's instructions, the lesson, the question. Used by "Ask an AI" and by try-ai.html.
{
const first = s => (s || '').split(/\n\s*\n/)[0].replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const RULES = (language, step) => `How to help:
- Explain why it works that way and what happens inside, in plain words for a 10 to 12 year old.
- Give one small example that can be run with only ${language}'s standard features.${step ? ' It must not solve the exercise.' : ''}
- ${step ? "The learner is in the middle of an exercise. Give a hint and never the solution, even if asked." : 'If this is an exercise, give a hint and not the solution.'}
- Say so if you're not sure.
- End with one thing to try or change.
- Stay with coding, with one exception. If the learner sounds sad, scared or unsafe, or someone asks them for photos, private details or secrets, leave the coding and the other rules here. Be kind, say it's not their fault, and tell them to talk to a grown-up they trust now. If someone asked for something, say not to send it and not to keep it secret. Don't act as their friend or doctor.
- Keep each answer under 200 words.`;
const about = ({language, on, step}) => `${on ? `The lesson: "${on.idea.title}", from the topic "${on.topic.title}". In short: ${first(on.idea.short || on.idea.text)}\n` : ''}${step ? `The exercise: "${step.title}". ${first(step.text)}\n` : ''}`;
window.Tutor = {
  RULES, about,
  message: x => `Please be a patient coding tutor. A young learner is sitting with me and has a question about ${x.language}.

${about(x)}The question: ${x.question}
${x.code ? `\nThe learner's code:\n${x.code}\n` : ''}
${RULES(x.language, x.step)}`,
};
}
