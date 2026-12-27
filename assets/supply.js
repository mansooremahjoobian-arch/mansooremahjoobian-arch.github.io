const model=JSON.parse(document.getElementById('decision-data').textContent);
const labels={landed_cost_eur:'Landed cost',lead_time_days:'Lead time',otif_pct:'OTIF',recovery_days:'Recovery time',lpi_score:'Country LPI'};
const notes={
  'Balanced':'A combines the shortest assumed recovery time and a high LPI score, despite the highest landed cost.',
  'Cost pressure':'E combines a lower assumed unit cost with a five-day lead time. Cost pressure gives landed cost the greatest weight.',
  'Disruption response':'A has the shortest assumed recovery time; this scenario places the greatest weight on recovery.'
};
function drawBars(id,rows,label,display,ratio){
  const container=document.getElementById(id);
  container.replaceChildren();
  rows.forEach(row=>{
    const bar=document.createElement('div');bar.className='bar-row';
    const title=document.createElement('div');title.className='bar-label';
    const name=document.createElement('span');name.textContent=label(row);
    const value=document.createElement('strong');value.textContent=display(row);
    title.append(name,value);
    const track=document.createElement('div');track.className='track';track.setAttribute('aria-hidden','true');
    const fill=document.createElement('span');fill.style.width=(ratio(row)*100)+'%';track.append(fill);
    bar.append(title,track);container.append(bar);
  });
}
function rankLabel(r){return r.rank+'. Supplier '+r.supplier+' · '+r.country}
function winnerLabel(r){return 'Supplier '+r.supplier+' · '+r.country}
function updateScenario(){
  const s=document.getElementById('scenario').value;
  const w=model.weights.filter(r=>r.scenario===s);
  const ranks=model.rankings.filter(r=>r.scenario===s);
  drawBars('weights',w,r=>labels[r.criterion],r=>(r.weight*100).toFixed(1)+'%',r=>r.weight);
  drawBars('ranking',ranks,rankLabel,r=>r.score.toFixed(3),r=>r.score);
  document.getElementById('cr').textContent=model.consistency.find(r=>r.scenario===s).cr.toFixed(4);
  document.getElementById('winner').textContent=winnerLabel(ranks[0]);
  document.getElementById('scenario-note').textContent=notes[s];
}
function updateCost(){
  const weight=Number(document.getElementById('cost-weight').value);
  const ranks=model.sensitivity.filter(r=>r.cost_weight_pct===weight);
  document.getElementById('cost-label').textContent=weight+'%';
  document.getElementById('cost-winner').textContent=winnerLabel(ranks[0]);
  document.getElementById('cost-score').textContent=ranks[0].score.toFixed(3);
  drawBars('sensitivity',ranks,rankLabel,r=>r.score.toFixed(3),r=>r.score);
}
document.getElementById('scenario').addEventListener('change',updateScenario);
document.getElementById('cost-weight').addEventListener('input',updateCost);
