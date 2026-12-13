// Hand-labeled portfolio queries. Run separately from the algorithm unit tests.
const query = require('./docs/search.js')(require('./docs/profile.js'));
const cases = {
  'BizGuard AI': ['Explain the business risk model', 'Where did you use SHAP?', 'Which project uses XGBoost?'],
  'Legal metrology': ['What does the label checker do?', 'What regulations does your project cover?'],
  'Technical skills': ['What languages can you code in?', 'Which databases have you used?'],
  'Education': ['Where do you study?', 'When will Abdul graduate?', 'What is your degree?'],
  'Coursework': ['Have you done a course on Coursera?', 'Any IBM certifications?'],
  'Roles of interest': ['Are you seeking an internship?', 'Which jobs interest you?'],
  'RAG Q&A Chatbot': ['How are PDF passages ranked?', 'Does the chatbot work offline?', 'What is BM25?'],
  'About Abdul': ['Introduce yourself', 'Who is Abdul Bari Siddiqua?']
};
let n=0, hits=0, first=0, reciprocal=0;
for (const [title, questions] of Object.entries(cases)) {
  for (const question of questions) {
    const rank = query(question).findIndex(item=>item.title===title)+1;
    n++;
    if (rank === 1) first++;
    if (rank) { hits++; reciprocal+=1/rank; }
    if (rank !== 1) console.log({question,title,rank});
  }
}
console.log({queries:n,first,topThree:hits,meanReciprocalRank:(reciprocal/n).toFixed(3)});
const unsupported = ['What is his salary?', 'What is your favorite sport?',
  'Which airlines have you worked for?', 'When did Abdul join Google?',
  'Where did you use Kubernetes?', 'Which cars do you like?'];
const misses = unsupported.filter(q => query(q).length);
console.log({unsupported:unsupported.length,correctlyEmpty:unsupported.length-misses.length,unexpectedMatches:misses});
