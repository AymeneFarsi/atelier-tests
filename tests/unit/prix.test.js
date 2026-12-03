const { totalAvecTva } = require('../../src/prix');
test('100 avec TVA 20%', () => expect(totalAvecTva(100)).toBe(120));
test('50 avec TVA 10%', () => expect(totalAvecTva(50, 0.1)).toBe(55));
