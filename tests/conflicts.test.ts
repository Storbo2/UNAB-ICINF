import {describe,it,expect} from 'vitest';
import {overlaps} from '../src/utils';
describe('interval conflicts',()=>{
 it('finds partial and total overlap',()=>{expect(overlaps({day:1,start:'09:00',end:'10:30'},{day:1,start:'10:00',end:'11:00'})).toBe(true);expect(overlaps({day:1,start:'09:00',end:'11:00'},{day:1,start:'09:00',end:'11:00'})).toBe(true)});
 it('allows consecutive and different day blocks',()=>{expect(overlaps({day:1,start:'09:00',end:'10:00'},{day:1,start:'10:00',end:'11:00'})).toBe(false);expect(overlaps({day:1,start:'09:00',end:'10:00'},{day:2,start:'09:30',end:'10:30'})).toBe(false)});
});
