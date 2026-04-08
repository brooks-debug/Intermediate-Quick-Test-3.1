import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Intermediate';
const TEST_UNIT = '1';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. Anya’s in the kitchen. She ________ dinner.'], options: ['cooks', '’s cooking', 'will cook'], correct: 1, explanation: 'The present continuous ("’s cooking") is used to describe an action happening right now, at the moment of speaking.' },
        { id: 'g2', text: ['2. I ________ to eat fresh vegetables – I don’t like frozen.'], options: ['prefers', '’m preferring', 'prefer'], correct: 2, explanation: 'The verb "prefer" is a state verb (stative verb) and is not typically used in the continuous form. The present simple ("prefer") is correct.' },
        { id: 'g3', text: ['3. Today most people ________ on junk food.'], options: ['cuts down', 'are cutting down', 'is cutting down'], correct: 1, explanation: 'The present continuous ("are cutting down") is used for a trend or a changing situation happening around the present time. "People" is a plural noun, so we use "are".' },
        { id: 'g4', text: ['4. It’s hot in here! ________ open the window?'], options: ['Will I', 'Shall I', 'Do I'], correct: 1, explanation: '"Shall I" is the correct modal form used to make an offer or a suggestion in the first person singular.' },
        { id: 'g5', text: ['5. He ________ swimming on Tuesdays.'], options: ['always goes', 'is always going', 'goes always'], correct: 0, explanation: 'The adverb of frequency ("always") goes before the main verb in the present simple tense ("always goes") to describe a regular habit.' },
        { id: 'g6', text: ['6. A Is there anything on TV tonight?', 'B I don’t know. ________ online.'], options: ['I’ll look', 'I’m going to look', 'I look'], correct: 0, explanation: '"I\'ll look" (will) is used for a spontaneous decision made at the moment of speaking.' },
        { id: 'g7', text: ['7. We ________ the cinema on Saturday. Would you like to come?'], options: ['will go to', 'go to', 'are going to'], correct: 2, explanation: 'The present continuous ("are going to") is used for fixed arrangements and plans in the future.' },
        { id: 'g8', text: ['8. My brother ________ a job at the moment.'], options: ['isn’t having', 'won’t have', 'doesn’t have'], correct: 2, explanation: 'When "have" means possession, it is a state verb and cannot be used in continuous tenses. The correct negative present simple form is "doesn\'t have".' },
        { id: 'g9', text: ['9. I promise I ________ anyone else!'], options: ['won’t to tell', 'won’t tell', '’m not telling'], correct: 1, explanation: '"Will" and "won\'t" are used to make promises. They are followed by the base form of the verb ("tell", not "to tell").' },
        { id: 'g10', text: ['10. We’re ________ about you at the moment, and we hope you’ll be home soon.'], options: ['believing', 'knowing', 'thinking'], correct: 2, explanation: 'Unlike "believe" and "know" which are state verbs, "think" can be used in the continuous form when it means "having thoughts in your mind" as an active process.' },
        { id: 'g11', text: ['11. The traffic’s terrible. I ________ miss my train.'], options: ['will to', '’m going to', 'go to'], correct: 1, explanation: '"Going to" is used for future predictions when there is present evidence (the terrible traffic) that something will happen.' },
        { id: 'g12', text: ['12. A ________ we order some salad?', 'B Good idea.'], options: ['Must', 'Will', 'Shall'], correct: 2, explanation: '"Shall we" is the standard phrase used to make a suggestion to a group including yourself.' },
        { id: 'g13', text: ['13. Tom ________ arrives on time. He’s always late.'], options: ['never', 'sometimes', 'often'], correct: 0, explanation: 'If someone is "always late", it logically means they "never" arrive on time.' },
        { id: 'g14', text: ['14. Where ________ on holiday this year?'], options: ['you are going', 'are you going', 'do you go'], correct: 1, explanation: 'The present continuous ("are you going") is the correct tense to ask about planned future arrangements. The word order must be auxiliary + subject + verb.' },
        { id: 'g15', text: ['15. People’s characters ________ on their family background.'], options: ['are depending', 'depends', 'depend'], correct: 2, explanation: '"Depend" is a state verb, so it takes the present simple. The subject "characters" is plural, so the verb is "depend" (without an -s).' },
        { id: 'g16', text: ['16. What ________ next weekend?'], options: ['do you do', 'will do you', 'are you doing'], correct: 2, explanation: 'The present continuous ("are you doing") is the standard way to ask about someone\'s fixed plans or arrangements for the near future.' },
        { id: 'g17', text: ['17. I’m not ________ speak to José any more.'], options: ['will', 'going', 'going to'], correct: 2, explanation: 'The "going to" future structure requires the word "to" before the base verb ("going to speak").' },
        { id: 'g18', text: ['18. She ________ eats meat or fish. She’s a strict vegetarian.'], options: ['often', 'never', 'sometimes'], correct: 1, explanation: 'A strict vegetarian does not eat meat or fish, so the correct adverb of frequency is "never".' },
        { id: 'g19', text: ['19. How many cups of coffee ________ a day?'], options: ['do you drink', 'are you drinking', 'you drink'], correct: 0, explanation: 'To ask about a daily habit or routine, the present simple is required, formatted as auxiliary "do" + subject "you" + base verb "drink".' },
        { id: 'g20', text: ['20. What ________ when he finishes university?'], options: ['is he going to do', 'does he do', 'he does'], correct: 0, explanation: 'We use "is he going to do" to ask about future plans or intentions after an upcoming event.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences with food words.\nb Tick (✓) the correct word(s) for the definitions, A, B, or C.\nc Tick (✓) the correct prefix, A, B, or C, to make the adjective negative.',
      questions: [
        { id: 'v1', text: ['1. Beetroot and cabbage are types of ________'], options: ['vegetables', 'fruit', 'meat'], correct: 0, explanation: 'Both beetroot and cabbage belong to the "vegetables" food group.' },
        { id: 'v2', text: ['2. I love seafood, especially ________'], options: ['boiled', 'raw', 'prawns'], correct: 2, explanation: '"Prawns" are a type of shellfish and are categorized as seafood. "Boiled" and "raw" are adjectives describing how food is prepared, not types of seafood.' },
        { id: 'v3', text: ['3. Food that isn’t cooked is ________'], options: ['fried', 'raw', 'grilled'], correct: 1, explanation: '"Raw" is the adjective used to describe food that has not been subjected to cooking.' },
        { id: 'v4', text: ['4. I’m trying to cut ________ meat. Vegetarian food is better for the planet.'], options: ['down out', 'down on', 'down'], correct: 1, explanation: 'The phrasal verb "cut down on" means to reduce the amount of something you eat or consume.' },
        { id: 'v5', text: ['5. This curry is really ________. It has lots of chillies in it.'], options: ['fresh', 'raw', 'spicy'], correct: 2, explanation: 'Chillies give food a hot, burning flavor, which is described as "spicy".' },
        { id: 'v6', text: ['6. We don’t have any ________ because this is a seafood restaurant.'], options: ['beef', 'mussels', 'squid'], correct: 0, explanation: '"Beef" is meat from a cow, not seafood. Mussels and squid are seafood.' },
        { id: 'v7', text: ['7. I don’t want to cook tonight. Let’s eat ________'], options: ['down', 'out', 'on'], correct: 1, explanation: 'The phrasal verb "eat out" means to go to a restaurant to eat rather than cooking at home.' },
        { id: 'v8', text: ['8. your grandfather’s / grandmother’s mother'], options: ['great-grandfather', 'great-grandmother', 'grandmother'], correct: 1, explanation: 'The mother of your grandparent is called your "great-grandmother".' },
        { id: 'v9', text: ['9. a child who lives with a new family not their birth parents'], options: ['stepchild', 'only child', 'adopted child'], correct: 2, explanation: 'An "adopted child" legally becomes part of a new family. A stepchild is the child of a new spouse.' },
        { id: 'v10', text: ['10. a sister who only has one parent the same as you'], options: ['half-sister', 'step-sister', 'only child'], correct: 0, explanation: 'A "half-sister" shares exactly one biological parent with you.' },
        { id: 'v11', text: ['11. your husband’s / wife’s brother'], options: ['stepbrother', 'brother-in-law', 'half-brother'], correct: 1, explanation: 'Relatives gained through marriage take the suffix "-in-law", making your spouse\'s brother your "brother-in-law".' },
        { id: 'v12', text: ['12. relatives who aren’t immediate family'], options: ['modern family', 'stepfamily', 'extended family'], correct: 2, explanation: 'Your "extended family" includes aunts, uncles, cousins, and grandparents outside of your immediate household.' },
        { id: 'v13', text: ['13. a child without brothers and sisters'], options: ['a stepchild', 'an adopted child', 'an only child'], correct: 2, explanation: 'A child with no siblings is called "an only child".' },
        { id: 'v14', text: ['14. a woman who marries someone with children'], options: ['stepdaughter', 'mother-in-law', 'stepmother'], correct: 2, explanation: 'A woman who marries your father but is not your biological mother is your "stepmother".' },
        { id: 'v15', text: ['15. reliable'], options: ['un-', 'dis-', 'in-'], correct: 0, explanation: 'The negative prefix for reliable is "un-", forming "unreliable".' },
        { id: 'v16', text: ['16. responsible'], options: ['in-', 'im-', 'ir-'], correct: 2, explanation: 'Words beginning with "r" typically take the prefix "ir-" to form the negative: "irresponsible".' },
        { id: 'v17', text: ['17. organized'], options: ['ir-', 'dis-', 'il-'], correct: 1, explanation: 'The negative prefix for organized is "dis-", forming "disorganized".' },
        { id: 'v18', text: ['18. imaginative'], options: ['im-', 'in-', 'un-'], correct: 2, explanation: 'The negative prefix for imaginative is "un-", forming "unimaginative".' },
        { id: 'v19', text: ['19. sensitive'], options: ['un-', 'in-', 'dis-'], correct: 1, explanation: 'The negative prefix for sensitive is "in-", forming "insensitive".' },
        { id: 'v20', text: ['20. patient'], options: ['in-', 'un-', 'im-'], correct: 2, explanation: 'Words starting with "p" or "m" typically take the prefix "im-" to form the negative: "impatient".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['cr<b>a</b>b', 's<b>a</b>lmon', 'pr<b>aw</b>n'], correct: 2, explanation: '"Prawn" contains the long /ɔː/ (aw) vowel sound. "Crab" and "salmon" both share the short /æ/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['ch<b>i</b>cken', 'cook<b>ie</b>', 'f<b>i</b>sh'], correct: 1, explanation: '"Cookie" ends with the /i/ (or long /iː/) vowel sound. "Chicken" and "fish" both share the short /ɪ/ vowel sound for their highlighted letters.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['fr<b>o</b>zen', 't<b>o</b>pping', 'l<b>o</b>w-fat'], correct: 1, explanation: '"Topping" uses the short /ɒ/ (oh) vowel sound. "Frozen" and "low-fat" both share the /əʊ/ (oh) diphthong.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['p<b>i</b>zza', 'b<b>ea</b>ns', 'p<b>ea</b>r'], correct: 2, explanation: '"Pear" contains the /eə/ (air) diphthong. "Pizza" and "beans" both share the long /iː/ vowel sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['j<b>a</b>r', 'cr<b>a</b>b', 'sn<b>a</b>ck'], correct: 0, explanation: '"Jar" contains the long /ɑː/ vowel sound. "Crab" and "snack" both share the short /æ/ vowel sound.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>SEN</b>|si|ble', 'sen|<b>SI</b>|ble', 'sen|si|<b>BLE</b>'], correct: 0, explanation: 'The word "sensible" is stressed on the first syllable (SEN-si-ble).' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>IM</b>|pa|tient', 'im|<b>PA</b>|tient', 'im|pa|<b>TIENT</b>'], correct: 1, explanation: 'The word "impatient" is stressed on the second syllable (im-PA-tient). The prefix is usually unstressed.' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>RE</b>|bel|lious', 're|<b>BEL</b>|lious', 're|bel|<b>LIOUS</b>'], correct: 1, explanation: 'The word "rebellious" is stressed on the second syllable (re-BEL-lious).' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>IM</b>|ma|ture', 'im|<b>MA</b>|ture', 'im|ma|<b>TURE</b>'], correct: 2, explanation: 'The word "immature" has primary stress on the third syllable (im-ma-TURE).' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>UN</b>|friend|ly', 'un|<b>FRIEND</b>|ly', 'un|friend|<b>LY</b>'], correct: 1, explanation: 'The word "unfriendly" retains the stress of the root word "friend" on the second syllable (un-FRIEND-ly).' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}