// MECH-10 Eclipse — arte pixelada original. Todas as camadas são vetores de pixels
// desenhados no Canvas, sem sprites de terceiros e sem recursos externos.
export const ARMOR_PALETTE=Object.freeze({
 ink:'#17152e',deep:'#262041',shadow:'#443675',purple:'#7652c8',violet:'#ad8cf1',
 metal:'#9587c4',silver:'#d6d4fa',white:'#fff7e7',goldDark:'#97642e',gold:'#f5bc55',
 goldLight:'#ffe6a0',cyanDark:'#167f92',cyan:'#39e3ed',cyanLight:'#bdfcf5',skin:'#e7b78e'
});
export const isMechComplete=levels=>Array.from({length:10},(_,i)=>i+1).every(n=>levels.includes(n));
export function characterBounds(levels=[],saber=true){
 const wing=levels.includes(7),shoulder=levels.includes(6),helmet=levels.includes(9);
 return {left:wing?-29:shoulder?-21:-14,right:isMechComplete(levels)&&saber?40:wing?29:shoulder?21:14,top:helmet?-33:wing?-28:-20,bottom:28};
}
export function drawCharacter(ctx,x,y,levels=[],walk=0,scale=1,glow=0,options={}){
 const has=n=>levels.includes(n),complete=isMechComplete(levels);
 const step=walk?(Math.floor(walk/8)%2?2:-2):0,face=options.facing===-1?-1:1;
 const active=complete&&options.saber!==false;
 const pulse=Math.max(0,Math.min(1,options.ignition??1));
 const g=glow>.25?ARMOR_PALETTE.cyanLight:ARMOR_PALETTE.cyan;
 const C=ARMOR_PALETTE;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(scale*face,scale);
 const p=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const lines=(rows,color)=>{for(const [x,y,w,h=1] of rows)p(x,y,w,h,color)};
 // Sombra e propulsores. A silhueta se expande de forma progressiva.
 p(-15,23,30,3,'#25254170');p(-11,26,22,1,'#27243e50');
 if(has(7)){
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   // Asa articulada em três lâminas, dourada por fora.
   lines([[10,-17,8,31],[16,-23,8,31],[23,-28,5,26],[26,-24,3,18],[9,10,10,6]],C.ink);
   lines([[12,-16,5,26],[17,-20,5,25],[24,-25,3,18]],C.goldDark);
   lines([[13,-16,4,23],[18,-21,4,20],[24,-25,2,15]],C.gold);
   lines([[13,-16,2,18],[18,-21,2,16],[24,-25,1,12]],C.goldLight);
   lines([[14,-10,5,18],[19,-15,4,14],[22,-19,2,9]],C.purple);
   lines([[22,-16,1,12],[15,-4,2,12],[19,-9,2,10]],C.cyanDark);
   lines([[15,-3,1,9],[20,-8,1,6]],g);
   // turbina retro
   lines([[11,12,8,7],[13,19,4,3]],C.ink);p(12,13,6,4,C.goldDark);p(13,14,4,2,C.goldLight);
   if(options.motion!==false){p(14,19,2,3,C.cyan);if(glow>.1)p(14,22,2,2,C.cyanLight)}
   ctx.restore();
  }
 }
 // Silhueta humana antes da transformação.
 p(-8,-20,16,4,C.ink);p(-10,-16,20,9,C.ink);p(-7,-16,14,13,C.skin);
 p(-8,-18,16,5,'#4d3450');p(-6,-17,7,2,'#6f4760');p(-6,-11,2,2,C.ink);p(4,-11,2,2,C.ink);p(-2,-6,4,1,'#9e665b');
 p(-8,-3,16,14,C.ink);p(-6,-2,12,11,C.purple);p(-5,-1,10,2,C.violet);p(-3,2,6,3,C.deep);p(-2,2,4,1,C.goldLight);
 for(const [side,offset] of [[-1,step],[1,-step]]){
  ctx.save();ctx.scale(side,1);
  p(2,10,7,12+offset,C.ink);p(3,11,5,10+offset,C.deep);p(3,11,2,8+offset,C.shadow);
  // 01 · Botas Vector, contorno pesado e biqueira luminosa.
  if(has(1)){lines([[1,16+offset,10,7],[0,21+offset,14,4]],C.ink);p(2,17+offset,8,5,C.goldDark);p(3,17+offset,7,3,C.gold);p(1,21+offset,12,2,C.goldLight);p(3,23+offset,9,1,C.shadow);p(9,20+offset,3,2,C.cyan);}
  // 02 · Grevas Titan, metal segmentado, pistões e joelheira.
  if(has(2)){lines([[1,9,10,6],[2,14,9,5+offset]],C.ink);p(2,10,8,4,C.shadow);p(3,10,6,3,C.silver);p(2,14,8,4+offset,C.metal);p(3,14,2,4+offset,C.white);p(8,14,2,3+offset,C.purple);p(5,11,3,2,C.gold);p(6,16,1,2,C.cyan);}
  ctx.restore();
 }
 // Braços.
 for(const side of [-1,1]){
  ctx.save();ctx.scale(side,1);
  p(8,-2,5,13,C.ink);p(9,-1,3,10,C.skin);p(9,-1,3,3,C.violet);
  // 03 · Manoplas Pulse com juntas e microcélula de energia.
  if(has(3)){lines([[9,6,6,6],[8,10,8,5]],C.ink);p(10,7,4,4,C.goldDark);p(9,11,6,3,C.gold);p(10,11,4,1,C.goldLight);p(12,8,2,2,g);p(10,13,1,1,C.deep);p(13,13,1,1,C.deep)}
  // 04 · Braçadeiras Prism, placas angulares.
  if(has(4)){lines([[8,-1,8,7],[9,6,7,2],[10,8,5,2]],C.ink);p(9,0,6,6,C.shadow);p(9,0,4,2,C.silver);p(10,2,4,4,C.metal);p(14,1,1,4,C.gold);p(10,7,5,2,C.purple);p(11,7,3,1,g)}
  ctx.restore();
 }
 // 05 · Couraça Aegis: placas sobrepostas, quadril mecânico e medalhão.
 if(has(5)){
  lines([[-9,-5,18,4],[-11,-1,22,9],[-9,8,18,6],[-7,14,14,2]],C.ink);
  p(-8,-4,16,3,C.gold);p(-9,0,18,7,C.shadow);p(-8,0,16,3,C.silver);
  p(-8,3,5,4,C.metal);p(3,3,5,4,C.metal);p(-7,7,14,3,C.goldDark);p(-6,7,12,2,C.gold);
  p(-7,10,14,3,C.deep);p(-6,11,12,2,C.purple);p(-3,-2,6,8,C.ink);p(-2,-1,4,5,C.violet);
  p(-6,0,2,1,C.white);p(4,0,2,1,C.white);
 }
 // 06 · Ombreiras Atlas: grande silhueta de ombros escalonada.
 if(has(6)){
  for(const side of [-1,1]){
   ctx.save();ctx.scale(side,1);
   lines([[8,-7,9,2],[7,-5,13,4],[9,-1,12,4],[11,3,8,2]],C.ink);
   lines([[9,-6,7,2],[8,-4,11,3],[10,-1,10,3],[12,2,6,2]],C.goldDark);
   lines([[9,-6,7,1],[8,-4,11,2],[10,-1,9,1]],C.gold);
   lines([[9,-6,6,1],[9,-4,8,1]],C.goldLight);
   p(11,0,6,2,C.purple);p(12,1,4,1,C.violet);p(17,-2,1,2,g);
   ctx.restore();
  }
 }
 // 08 · Núcleo Nexus, um cristal central em forma de losango.
 if(has(8)){
  lines([[-3,-3,6,2],[-5,-1,10,2],[-7,1,14,4],[-5,5,10,2],[-3,7,6,2]],C.ink);
  lines([[-2,-2,4,2],[-4,0,8,2],[-5,2,10,3],[-3,5,6,2],[-1,7,2,1]],C.gold);
  lines([[-1,-1,2,2],[-3,1,6,2],[-4,3,8,1],[-2,4,4,2]],C.cyanDark);
  lines([[-1,0,2,2],[-2,2,4,2],[-1,4,2,1]],g);
  p(-1,2,2,1,C.white);p(-6,10,3,1,C.cyan);p(3,10,3,1,C.cyan);
 }
 // 09 · Elmo Sentinel. Design próprio, com crista, orelheiras e máscara segmentada.
 if(has(9)){
  lines([[-3,-33,6,5],[-6,-30,12,4],[-10,-26,20,3],[-12,-23,24,17],[-9,-6,18,3],[-5,-3,10,2]],C.ink);
  lines([[-2,-32,4,5],[-5,-29,10,3],[-9,-25,18,3],[-11,-22,22,13],[-8,-9,16,4],[-4,-5,8,2]],C.shadow);
  p(-2,-31,4,6,C.gold);p(-1,-32,2,3,C.goldLight);
  p(-8,-25,16,4,C.silver);p(-7,-25,14,1,C.white);p(-10,-21,20,3,C.goldDark);p(-9,-21,18,2,C.gold);
  p(-9,-18,18,8,C.deep);p(-7,-17,14,6,C.skin);
  p(-6,-16,3,2,C.ink);p(3,-16,3,2,C.ink);
  p(-10,-10,4,4,C.gold);p(6,-10,4,4,C.gold);p(-6,-10,12,4,C.metal);
  p(-5,-7,10,2,C.silver);p(-3,-5,6,2,C.shadow);
  p(-11,-18,2,6,C.goldLight);p(9,-18,2,6,C.goldLight);
 }
 // 10 · Visor Eclipse e Sabre Íon. A lâmina é somente cosmética.
 if(has(10)){
  lines([[-10,-19,20,3],[-12,-16,24,6],[-9,-10,18,2]],C.ink);
  p(-10,-18,20,3,C.cyanDark);p(-11,-15,22,4,C.violet);p(-10,-15,20,3,C.cyan);
  p(-8,-15,16,1,C.cyanLight);p(-5,-14,10,1,C.white);
  p(-11,-17,2,2,C.goldLight);p(9,-17,2,2,C.goldLight);p(-3,-8,6,2,C.gold);
  p(-1,-7,2,1,C.cyanLight);
  // Guarnição dourada e punho, mesmo com lâmina desligada.
  ctx.save();ctx.translate(14,12);
  p(-2,-2,7,6,C.ink);p(-1,-1,5,4,C.gold);p(0,0,3,2,C.deep);
  p(4,-3,4,5,C.ink);p(5,-2,2,3,C.silver);
  // Uma lâmina inclinada, pixel por pixel; brilho externo translúcido e núcleo branco.
  if(active&&pulse>0){
   const n=Math.max(1,Math.round(pulse*25));
   // Separate glow, casing and core passes so the blade retains a brilliant white center.
   for(let i=0;i<n;i++){const bx=7+Math.floor(i*.56),by=-3-i;p(bx-3,by-2,8,5,'#38def22c')}
   for(let i=0;i<n;i++){const bx=7+Math.floor(i*.56),by=-3-i;p(bx-1,by,5,2,C.cyanDark)}
   for(let i=0;i<n;i++){const bx=7+Math.floor(i*.56),by=-3-i;p(bx,by,3,2,C.cyan)}
   for(let i=0;i<n;i++){const bx=7+Math.floor(i*.56),by=-3-i;p(bx+1,by,1,2,C.white)}
   const bx=7+Math.floor((n-1)*.56),by=-3-(n-1);
   p(bx-1,by-1,4,1,g);p(bx,by-2,2,1,g);
   if(options.motion!==false&&glow>.25){p(bx+5,by+2,2,1,C.cyanLight);p(bx-3,by-4,1,1,C.white)}
  }
  ctx.restore();
 }
 ctx.restore();
}
export function renderPortrait(canvas,levels,phase=0,celebrate=false,options={}){
 const ctx=canvas.getContext('2d');if(!ctx)return;ctx.imageSmoothingEnabled=false;const w=canvas.width,h=canvas.height;
 const C=ARMOR_PALETTE;const complete=isMechComplete(levels);
 ctx.fillStyle='#17152f';ctx.fillRect(0,0,w,h);
 // Câmara de montagem. O chão e a grade são pixelados.
 ctx.fillStyle=complete?'#282443':'#282347';for(let x=0;x<w;x+=12)ctx.fillRect(x,0,1,h);for(let y=0;y<h;y+=12)ctx.fillRect(0,y,w,1);
 const cx=Math.round(w*.5),cy=Math.round(h*.47),r=Math.round(Math.min(w,h)*.35);
 for(let i=0;i<32;i++){const a=i*Math.PI/16;ctx.fillStyle=i%4===0?C.goldDark: '#51446c';ctx.fillRect(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),i%4===0?3:1,i%4===0?3:1)}
 ctx.fillStyle='#40325f';ctx.fillRect(w*.12,h*.88,w*.76,5);ctx.fillStyle=C.violet;ctx.fillRect(w*.25,h*.88,w*.5,1);
 if(celebrate){for(let i=0;i<26;i++){const a=i*Math.PI/13+phase*.018,rr=(phase*1.25+i*8)%r+r*.23;ctx.fillStyle=i%3===0?C.goldLight:C.cyan;ctx.fillRect(Math.round(cx+Math.cos(a)*rr),Math.round(cy+Math.sin(a)*rr),i%3===0?3:2,2)}}
 const scale=Math.max(1,Math.floor(Math.min(w/83,h/73)));
 const bob=options.motion===false?0:Math.sin(phase*.06)*1.5;
 drawCharacter(ctx,cx- (complete&&options.saber!==false?scale*3:0),cy+bob,levels,0,scale,Math.sin(phase*.12),options);
}
