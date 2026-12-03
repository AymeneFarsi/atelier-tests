const { idValide, emailValide } = require('../../src/validators');
test('id 5 valide', () => expect(idValide('5')).toBe(true));
test('id abc invalide', () => expect(idValide('abc')).toBe(false));
test('email correct', () => expect(emailValide('a@b.com')).toBe(true));
test('email incorrect', () => expect(emailValide('abc')).toBe(false));
