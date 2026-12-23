import {build} from 'esbuild';
const r=await build({entryPoints:['src/js/main.js'],bundle:true,splitting:true,format:'esm',minify:true,target:'es2022',outdir:process.argv[2],entryNames:'[name]',chunkNames:'c-[name]',metafile:true,nodePaths:['node_modules'],absWorkingDir:process.cwd()});
for(const[k,v]of Object.entries(r.metafile.outputs))console.log(k.split('/').pop(),(v.bytes/1024).toFixed(0)+'KB');
