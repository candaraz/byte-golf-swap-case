import { readFileSync, readdirSync, writeFileSync } from 'fs';
const name = readdirSync('/input')[0], data = readFileSync('/input/'+name);
data.set(data.map(c=>c^32*(((c|32)-97)>>>0<26)));
writeFileSync('/output/'+name.replace('in', 'out'), data);
