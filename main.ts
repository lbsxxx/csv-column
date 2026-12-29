// Byte scanner: count commas outside double-quoted sections, per line.
import * as fs from 'fs';

const name = fs.readdirSync('/input').find((n) => n.endsWith('.in'))!;
const data = fs.readFileSync('/input/' + name);
const out: string[] = [];
let fields = 1;
let quoted = false;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    out.push(String(fields));
    fields = 1;
    quoted = false;
  } else if (b === 34) {
    if (quoted && data[i + 1] === 34) {
      i++;
    } else {
      quoted = !quoted;
    }
  } else if (b === 44 && !quoted) {
    fields++;
  }
}

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync(
  '/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\n') + '\n' : '',
);
