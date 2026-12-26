/* ---------- ligar o aparelho ---------- */
tamanho();
brilho();barra();
{const volta=(()=>{try{const v=sessionStorage.getItem('vpu_volta');sessionStorage.removeItem('vpu_volta');return v}catch(e){}})();const boot=d=>{titulo();if((volta||d&&d.jogando)&&ler(CH,null)?.fl?.desbloq)continuar()};const h=window.claude?.hot;try{h?.snapshot?.(()=>({jogando:!!S}))}catch(e){}if(h?.ready)h.ready(boot);else boot(h?.data)}
nuvemLiga();

