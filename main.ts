export default(s:string)=>s.replace(/[a-z]/gi,c=>c<`[`?c.toLowerCase():c.toUpperCase())
