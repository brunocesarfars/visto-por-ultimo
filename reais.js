/* id da foto -> arquivo em fotos/ */
const F=n=>'fotos/'+n+'.jpg',REAL=Object.fromEntries(['cafe','bia','espelho','ingresso','skate','skate2','campus','noite','corredor','ultimo','caio','avo','parede','av_lara','av_bia','av_caio','av_teo','av_julia','av_mae','carro','nina'].map(k=>[k,F(k)]));
/* onde está cada pista na foto de verdade */
const HSR={carro:[{x:.51,y:.612,r:.13}],cafe:[{x:.735,y:.655,r:.14}],bia:[{x:.53,y:.775,r:.12}],espelho:[{x:.795,y:.42,r:.12}],ingresso:[{x:.508,y:.608,r:.14}],skate:[{x:.5,y:.483,r:.11}],skate2:[{x:.5,y:.483,r:.11}],avo:[{x:.5,y:.945,r:.12,cap:'Escrito à caneta na borda: “Cine Aurora, última sessão, 1994”. O ano em que o filme parou.'}]};
