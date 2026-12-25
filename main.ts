import{readFileSync as r}from"fs";let s=r(0,"utf8"),a=s.split("\n");if(!a.at(-1))a.pop();process.stdout.write(a.map(l=>[...l].reverse().join("")).join("\n")+(a.length?"\n":""))
