import assert from 'node:assert/strict';
import { test } from 'node:test';
import { saoCarlosSpecialties, saoCarlosSpecialtyHead, saoCarlosSpecialtyList, specialtyScope } from './sao-carlos-specialties';

test('São Carlos has the ten requested stable specialty URLs', () => {
  assert.deepEqual(saoCarlosSpecialtyList.map(page => page.path), [
    '/tratamento-alcoolismo-sao-carlos', '/tratamento-cocaina-crack-sao-carlos',
    '/internacao-involuntaria-sao-carlos', '/internacao-voluntaria-sao-carlos', '/resgate-remocao-sao-carlos',
    '/clinica-recuperacao-feminina-sao-carlos', '/tratamento-jogos-compulsivos-apostas-sao-carlos', '/clinica-recuperacao-convenio-sao-carlos',
    '/tratamento-dependencia-jovens-sao-carlos', '/dependencia-medicamentos-tarja-preta-sao-carlos'
  ]);
});
test('female unit uses complete search copy within the public limits', () => {
  assert.equal(saoCarlosSpecialties.women.title, 'Clínica de Recuperação em São Carlos | Feminina 24h');
  assert.equal(saoCarlosSpecialties.women.description, 'Acolhimento discreto para mulheres em São Carlos SP, com equipe multidisciplinar e orientação familiar 24h pelo WhatsApp. Fale agora.');
  assert.ok(saoCarlosSpecialties.women.title.length <= 60);
  assert.ok(saoCarlosSpecialties.women.description.length <= 155);
});
test('female unit uses the requested H1 and four strategic H2 headings', () => {
  assert.equal(saoCarlosSpecialties.women.h1, 'Clínica de Recuperação em São Carlos – Unidade Feminina');
  assert.deepEqual(saoCarlosSpecialties.women.sections.map(section => section.title), [
    'Acolhimento especializado para mulheres em São Carlos',
    'Orientação familiar 24h e atendimento sigiloso',
    'Como funciona o tratamento e a equipe multidisciplinar',
    'Acesso regional e logística para famílias de São Carlos e região',
  ]);
});
test('female unit remains in São Carlos with the declared affiliation and no invented street address', () => {
  assert.match(saoCarlosSpecialties.women.intro, /unidade feminina em São Carlos/);
  assert.match(saoCarlosSpecialties.women.intro, /CNPJ 40\.241\.645\/0001-30/);
  assert.doesNotMatch(saoCarlosSpecialties.women.intro, /não há unidade da Central em São Carlos/);
  assert.equal(saoCarlosSpecialties.women.intro.includes('R. Alfredo Micelli'), false);
});
test('female voluntary reception remains separate from involuntary medical admission', () => {
  assert.match(saoCarlosSpecialties.women.notice, /acolhimento voluntário/);
  assert.match(saoCarlosSpecialties.women.notice, /unidade médica habilitada/);
  assert.match(saoCarlosSpecialties.women.notice, /13\.840\/2019/);
});
test('medical detox remains outside the own unit', () => assert.equal(specialtyScope.ownUnitMedicalDetox, false));
test('involuntary clinical admission remains outside the own unit', () => assert.equal(specialtyScope.ownUnitInvoluntaryHospitalization, false));
test('regional transport still requires appointment', () => assert.equal(specialtyScope.transport.byAppointment, true));
test('regional transport does not imply 24-hour service', () => assert.equal(specialtyScope.transport.roundTheClock, false));
test('psychology registration remains attributed to Margareth C. V. Moraes', () => {
  assert.equal(specialtyScope.psychology.name, 'Margareth C. V. Moraes');
  assert.equal(specialtyScope.psychology.registration, 'CRP 06/130268');
});
test('transport coordination remains Luiz Fernando Soares', () => assert.equal(specialtyScope.coordination.name, 'Luiz Fernando Soares'));
test('regional schema identifies only the nonmedical physical seat in Araraquara', () => {
  for (const page of saoCarlosSpecialtyList) {
    const script = saoCarlosSpecialtyHead(page.key).scripts[0];
    assert.ok(script);
    const business = JSON.parse(script.children)['@graph'][0];
    assert.deepEqual(business['@type'], ['LocalBusiness', 'MedicalOrganization']); assert.equal(business.parentOrganization.taxID, '40.241.645/0001-30');
    assert.equal(business.address.addressLocality, 'Araraquara');
    assert.equal(business.address.streetAddress, 'R. Alfredo Micelli, 70 - Condomínio Satélite');
    assert.equal(business.telephone, '(16) 99765-4579');
  }
});