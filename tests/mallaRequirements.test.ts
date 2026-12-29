import {describe,it,expect} from 'vitest';
import {careerPrerequisites,prerequisitesMet} from '../src/mallaRequirements';
describe('habilitación por prerrequisitos',()=>{
 it('permite cursos sin prerrequisitos',()=>expect(prerequisitesMet([],[])).toBe(true));
 it('exige ambos ramos para Física Experimental',()=>{
  const groups=careerPrerequisites.CFIS328;
  expect(prerequisitesMet(groups,[])).toBe(false);
  expect(prerequisitesMet(groups,['CFIS310'])).toBe(false);
  expect(prerequisitesMet(groups,['FMMP012'])).toBe(false);
  expect(prerequisitesMet(groups,['CFIS310','FMMP012'])).toBe(true);
 });
 it('respeta alternativas dentro de cada grupo',()=>{
  expect(prerequisitesMet([['A','B'],['C']],['B','C'])).toBe(true);
  expect(prerequisitesMet([['A','B'],['C']],['A'])).toBe(false);
 });
 it('exige métodos cuantitativos y base de datos para minería',()=>{
  expect(prerequisitesMet(careerPrerequisites.TDFI105,['TDFI103'])).toBe(false);
  expect(prerequisitesMet(careerPrerequisites.TDFI105,['TDFI103','FMSP316'])).toBe(true);
 });
});
