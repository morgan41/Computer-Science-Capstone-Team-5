import test from 'node:test';
import assert from 'node:assert/strict';
import {validateScenario,summarize} from './forecast.js';
test('valid scenario including zero staff',()=>assert.deepEqual(validateScenario('0','8'),{department:'General Care',available_staff:0,hours_per_staff:8}));
test('reject invalid inputs',()=>{for(const [s,h] of [['',8],[-1,8],[1.5,8],[1001,8],[9,0],[9,25],[9,'']]) assert.throws(()=>validateScenario(s,h));});
const row={date:'2026-12-02',patients:10,required_hours:12,capacity_hours:0,utilization_pct:null,risk:'High'};
test('summarize zero capacity',()=>assert.deepEqual(summarize({forecast:Array(7).fill(row),method:'test',disclaimer:'synthetic'}),{high:7,required:84,capacity:0}));
test('reject malformed response',()=>{assert.throws(()=>summarize({forecast:[]}));assert.throws(()=>summarize({forecast:Array(7).fill({...row,risk:'Unknown'}),method:'test',disclaimer:'synthetic'}));});
