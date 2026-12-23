"""The 12 animated service scenes (inline SVG, moved by CSS keyframes in site.css)."""
def S(k,b): return f'<svg class="scn scn-{k}" viewBox="0 0 240 160" aria-hidden="true">{b}</svg>'
R=lambda x,y,w,h,c='f',r=0,e='':f'<rect class="{c}" x="{x}" y="{y}" width="{w}" height="{h}"'+(f' rx="{r}"' if r else '')+f' {e}/>'
def P(d,c='l',e=''): return f'<path class="{c}" d="{d}" {e}/>'
def G(c,b,e=''): return f'<g class="{c}" {e}>{b}</g>'
def lap(x,y,w=86,h=56,inner=''): return R(x,y,w,h,'l',5)+P(f'M{x-12} {y+h+9}H{x+w+12}','l t')+inner
SC={
'windows-support':S('win',''.join(R(80+42*(i%2),26+42*(i//2),38,38,f'f sq s{i}') for i in range(4))+G('ld',''.join(f'<circle class="a d{i}" cx="{84+i*18}" cy="136" r="4.5"/>' for i in range(5)))),
'macos-support':S('mac',lap(66,34,108,72)+G('rot','<path class="l a-s" d="M120 50a20 20 0 1 1-17 9"/><path class="a" d="m99 47 2 17 15-8z"/>')+P('M120 59v12l8 5','l')+R(82,96,76,4,'dim')+R(82,96,76,4,'a bar')),
'software-installation':S('sof',P('M70 84v46h100V84','l t')+G('drp',P('M120 18v52M100 52l20 22 20-22','l a-s t'))+''.join(R(x,98,20,20,f'f pop s{i}',4) for i,x in enumerate((80,110,140)))),
'computer-setup':S('set',lap(22,60,66,46)+lap(152,60,66,46)+''.join(f'<g class="hop s{i}"><g class="hopy">{R(47,72,16,16,"a" if i%2 else "f",3)}</g></g>' for i in range(4))),
'device-connectivity':S('wif','<circle class="a" cx="120" cy="112" r="7"/>'+''.join(P(f'M{120-r*.76:.1f} {112-r*.66:.1f}A{r} {r} 0 0 1 {120+r*.76:.1f} {112-r*.66:.1f}',f'l t arc s{i}') for i,r in enumerate((28,52,76)))+R(28,104,30,34,'l',4)+R(34,96,18,10,'l')+R(186,92,22,46,'l',4)+P('M66 122h40M134 122h44','l dash')),
'troubleshooting':S('trb',P('M10 84h52l10-34 16 70 14-52 8 16h30l8-8 6 8h16l10-34 16 70 12-44 6 8h24','l dimline')+P('M10 84h52l10-34 16 70 14-52 8 16h30l8-8 6 8h16l10-34 16 70 12-44 6 8h24','l a-s t ecg','pathLength="100"')),
'remote-support':S('rem',R(44,24,152,108,'l',6)+P('M44 44h152','l')+'<circle class="a" cx="56" cy="34" r="3"/><circle class="f" cx="66" cy="34" r="3"/>'+''.join(R(62,58+i*22,14,14,'l',2)+P(f'm65 {65+i*22} 4 4 7-9',f'l a-s tick s{i}')+R(86,62+i*22,(84,62,74)[i],6,'dim',3) for i in range(3))+G('cur','<path class="f" d="M0 0v24l6-5 5 11 5-2-5-11h8z" stroke="var(--bg)" stroke-width="1.5"/>')),
'pos-systems':S('pos','<clipPath id="pc"><path d="M60 58h120v110H60z"/></clipPath><g clip-path="url(#pc)">'+G('rcp','<path class="f" d="M78 -52h84v110l-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6z"/>'+''.join(R(88,-40+i*13,(38,30,44,26,34,40)[i],4,'b')+R(140,-40+i*13,12,4,'ab') for i in range(6)))+'</g>'+R(48,36,144,24,'l',5)+R(66,46,108,5,'a',2)+'<circle class="a blink" cx="180" cy="48" r="3"/>'),
'cctv-installation':S('cct',P('M34 14v26','l t')+G('pan','<path class="cone" d="M70 52 236 20v122z"/>'+R(24,38,54,28,'f',5)+R(76,44,8,16,'a',2))+'<g class="walk"><circle class="f" cx="0" cy="104" r="6"/><path class="f" d="M-7 114h14v20H-7z"/><path class="l a-s" d="M-16 100v-8h8M8 92h8v8M16 134v8H8M-8 142h-8v-8"/></g>'),
'voip':S('voi',G('ring','<path class="f" d="M72 60c0-20 96-20 96 0v16c0 5-4 7-9 6l-15-3c-4-1-6-4-6-8v-7c-12-4-24-4-36 0v7c0 4-2 7-6 8l-15 3c-5 1-9-1-9-6z"/>')+P('M88 128l8-30h48l8 30z','l')+'<circle class="a" cx="120" cy="114" r="8"/>'+P('M52 38q-14 14-14 32M188 38q14 14 14 32','l a-s wv s0')+P('M36 24Q16 44 16 72M204 24q20 20 20 48','l a-s wv s1')),
'sonos-sound-systems':S('son',R(88,18,64,124,'l',10)+'<circle class="f cone1" cx="120" cy="98" r="22"/><circle class="a cone1" cx="120" cy="98" r="8"/><circle class="f cone2" cx="120" cy="46" r="10"/>'+''.join(R(x,60,8,40,f'a eq e{i}',2) for i,x in enumerate((20,36,52,68,164,180,196,212)))),
'projector-installation':S('prj','<path class="cone fl" d="M62 98 128 24v96z"/>'+R(18,86,48,28,'f',5)+'<circle class="a" cx="62" cy="100" r="7"/>'+P('M28 114v14M56 114v14','l')+R(128,18,96,104,'l')+'<circle class="l" cx="176" cy="70" r="32"/><path class="l" d="M140 70h72M176 34v72"/>'+G('swp','<path class="l a-s t" d="M176 70V38"/>')),
}
