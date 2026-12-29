// Prerrequisitos del catálogo 202010, conservando solo códigos de esta carrera.
// Cada grupo es una alternativa OR; todos los grupos deben cumplirse (AND).
export const careerPrerequisites:Record<string,string[][]>={
 ACAD101:[['TDFI101']],CFIS328:[['CFIS310'],['FMMP012']],FMMP112:[['FMMP012']],TDFI103:[['TDFI102']],
 ACAD102:[['ACAD101']],CFIS332:[['CFIS328'],['FMMP112']],FMMP212:[['FMMP112']],TDFI104:[['TDFI101']],
 FMSP316:[['FMMP212']],ING129:[['ING119']],INSW220:[['TDFI104'],['ACAD102']],INSW221:[['TDFI103']],PTEC101:[['TDFI102']],
 ING239:[['ING129']],INSW311:[['INSW221']],INSW312:[['INSW221']],PTEC102:[['PTEC101']],TDFI105:[['FMSP316'],['TDFI103']],
 ACAD103:[['ACAD102']],ING249:[['ING239']],INSW321:[['INSW311']],PTEC103:[['PTEC102']],PTEC105:[['PTEC102']],TDFI106:[['TDFI104']],
 INSW410:[['INSW321'],['PTEC105'],['PTEC103']],INSW411:[['INSW311']],INSW412:[['INSW312']],PTEC104:[['PTEC102']],PTEC106:[['PTEC105'],['PTEC103']],
 INSW420:[['INSW321'],['PTEC103'],['ACAD103']],INSW421:[['INSW410'],['PTEC106']],INSW422:[['INSW410']],PTEC107:[['PTEC104']]
};
export function prerequisitesMet(groups:string[][],approved:readonly string[]){
 return groups.every(group=>group.some(code=>approved.includes(code)));
}
