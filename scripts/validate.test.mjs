import test from 'node:test';
import assert from 'node:assert/strict';
import { validate } from './validate.mjs';
const date='2027-01-01', p='technology-security/2027/01-january/'+date+'.md';
const files={'README.md':'# Home\n','latest.md':'# Latest\n\n[Edition]('+p+')\n','technology-security/README.md':'# Archive\n\n[Edition](2027/01-january/'+date+'.md)\n','astrophysics/README.md':'# Archive\n','humanity-in-progress/README.md':'# Archive\n',[p]:'# Briefing — '+date+'\n\n**Edition:** '+date+'\n**Research cutoff:** '+date+' 08:00 IST\n\n## Executive summary\n\nTest.\n\n## Source register\n\n[Source](https://www.cisa.gov/)\n'};
const opts={branch:'feature/digest-'+date,changes:[['A',p],['M','latest.md'],['M','technology-security/README.md']]};
test('valid daily edition',()=>assert.deepEqual(validate(files,opts),[]));
test('reject additional file changes',()=>assert.ok(validate(files,{...opts,changes:[...opts.changes,['M','README.md']]}).length));
test('reject broken links and anchor',()=>assert.ok(validate({...files,[p]:files[p]+'\n[Broken](missing.md)\n[Anchor](#absent)\n'},opts).length>=2));
test('reject missing index and placeholder',()=>assert.ok(validate({...files,'latest.md':'# Latest\n',[p]:files[p]+'\nYYYY-MM-DD'},opts).length>=2));
test('reject invalid archive dates',()=>assert.ok(validate({...files,'technology-security/2027/02-february/2027-02-30.md':files[p]}).length));

test('non-daily validation feature branch is not treated as an edition',()=>assert.deepEqual(validate(files,{branch:'feature/digest-validation',changes:[]}),[]));
test('reject malformed date-like daily branch',()=>assert.ok(validate(files,{branch:'feature/digest-2027-02-30',changes:opts.changes}).length));

const weekly='2027-01-02', wp='humanity-in-progress/2027/01-january/'+weekly+'.md';
const weeklyFiles={...files,'humanity-in-progress/README.md':'# Humanity in Progress\n\n[Edition](2027/01-january/'+weekly+'.md)\n',[wp]:'# Humanity in Progress — '+weekly+'\n\n**Week covered:** 2026-12-26 to 2027-01-02\n**Research cutoff:** 2027-01-02 09:00 IST\n\n## Source register\n\n[Source](https://www.nasa.gov/)\n'};
const weeklyOpts={branch:'feature/humanity-'+weekly,changes:[['A',wp],['M','humanity-in-progress/README.md']]};
test('valid weekly humanity edition',()=>assert.deepEqual(validate(weeklyFiles,weeklyOpts),[]));
test('weekly humanity rejects daily index and script changes',()=>assert.ok(validate(weeklyFiles,{...weeklyOpts,changes:[...weeklyOpts.changes,['M','latest.md'],['M','scripts/validate.mjs']]}).length>=2));
test('weekly humanity rejects unindexed or undated editions',()=>assert.ok(validate({...weeklyFiles,'humanity-in-progress/README.md':'# Archive\n'},weeklyOpts).length));
test('weekly humanity rejects missing research cutoff',()=>assert.ok(validate({...weeklyFiles,[wp]:weeklyFiles[wp].replace('**Research cutoff:**','Cutoff:')},weeklyOpts).length));
