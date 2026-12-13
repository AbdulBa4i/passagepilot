const test = require('node:test');
const assert = require('node:assert/strict');
const search = require('./docs/search.js');
const query = search(require('./docs/profile.js'));
for (const [question, title] of [
  ['What projects have you built?', 'About Abdul'],
  ['how does the compliance tool check packaging?', 'Legal metrology'],
  ['What programming languages do you use?', 'Technical skills'],
  ['Which roles are you looking for?', 'Roles of interest'],
  ['how does this chatbot work?', 'RAG Q&A Chatbot'],
  ['when do you graduate?', 'Education'],
  ['Who is Abdul?', 'About Abdul'],
  ['What is Abdul’s salary?', undefined],
  ['  ', undefined]
]) test(question, () => assert.equal(query(question)[0]?.title, title));
test('rare terms outweigh frequent terms', () => {
  const find = search([{text:'alpha'}, {text:'alpha beta'}, {text:'alpha gamma'}]);
  assert.equal(find('beta alpha')[0].text,'alpha beta');
});
test('generic verbs alone cannot answer unsupported questions', () => {
  assert.deepEqual(query('Where did you use Kubernetes?'), []);
  assert.deepEqual(query('Which airlines have you worked for?'), []);
});
test('document search preserves names and verbs', () => {
  const find = search([{text:'Abdul worked here.'},{text:'worked here'}]);
  assert.equal(find('Abdul worked')[0].text,'Abdul worked here.');
  assert.equal(find('worked').length,2);
});
