// ============================================================
// APP LOGIC: Navigation, Rendering, Scoring
// Supports: mc (multiple choice), fb (fill-in-the-blank), sn (sentence aff/neg)
// Grammar charts rendered as HTML tables
// ============================================================
(function(){
  var navEl = document.getElementById('navTabs');
  var mainEl = document.getElementById('mainContent');
  var diagnosticDone = false;

  function buildNav(){
    navEl.innerHTML = '';
    navEl.appendChild(makeTab('diag','🩺 Diagnostic', true));
    LESSONS.forEach(function(l){
      var tab = makeTab(l.id, l.tab, diagnosticDone);
      if(!diagnosticDone) tab.classList.add('locked');
      navEl.appendChild(tab);
    });
  }

  function makeTab(id, label, enabled){
    var btn = document.createElement('button');
    btn.className = 'nav-tab';
    btn.dataset.target = id;
    btn.textContent = label;
    if(enabled) btn.addEventListener('click', function(){ showSection(id); });
    return btn;
  }

  function showSection(id){
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.toggle('active', t.dataset.target===id); });
    window.scrollTo(0,0);
    if(id==='diag') renderDiagnostic();
    else {
      var l = LESSONS.find(function(x){return x.id===id;});
      if(l) renderLesson(l);
    }
  }

  // ---------- Diagnostic ----------
  function renderDiagnostic(){
    var d = DIAGNOSTIC_TEST;
    var html = '<div class="card"><h2>🩺 '+d.title+'</h2><p class="desc">'+d.desc+'</p>';
    html += '<div class="progress-bar"><div class="progress-fill" id="diagProgress" style="width:0%"></div></div>';
    d.questions.forEach(function(q,i){ html += renderMC('diag',i,q,''); });
    html += '<div style="text-align:center;margin-top:20px">';
    html += '<button class="btn btn-primary" id="btnCheckDiag" onclick="window._checkDiag()">✅ Check Results</button></div>';
    html += '<div id="diagResult"></div></div>';
    mainEl.innerHTML = html;
  }

  window._checkDiag = function(){
    var qs = DIAGNOSTIC_TEST.questions, correct=0;
    qs.forEach(function(q,i){
      var sel = document.querySelector('input[name="diag_'+i+'"]:checked');
      var block = document.getElementById('qblock_diag_'+i);
      var reveal = block.querySelector('.answer-reveal');
      block.querySelectorAll('.option-btn').forEach(function(b,j){
        b.style.pointerEvents='none';
        if(j===q.ans) b.classList.add('correct');
        if(sel && +sel.value===j && j!==q.ans) b.classList.add('incorrect');
      });
      if(sel && +sel.value===q.ans) correct++;
      reveal.classList.add('show');
      reveal.className='answer-reveal show '+(sel && +sel.value===q.ans?'right':'wrong');
    });
    var level, color, advice;
    if(correct<=5){level='Pre-A1 (Breakthrough)';color='#d95f24';advice='Start from <b>Lesson 1</b> to build a solid foundation.';}
    else if(correct<=10){level='A1';color='#5a3fd6';advice='Good A1 level! Review first lessons, focus on Lessons 7–10.';}
    else{level='A2';color='#0d9488';advice='Excellent A2! Review advanced lessons to consolidate.';}
    diagnosticDone=true;
    var pct=Math.round((correct/qs.length)*100);
    document.getElementById('diagProgress').style.width=pct+'%';
    document.getElementById('diagResult').innerHTML=
      '<div class="result-box" style="background:linear-gradient(135deg,'+color+'15,'+color+'08);border:2px solid '+color+'30">'+
      '<h3>📊 Your Result</h3><div class="level" style="color:'+color+'">'+level+'</div>'+
      '<div class="score">'+correct+' / '+qs.length+' correct ('+pct+'%)</div>'+
      '<p style="margin-top:15px;color:#555">'+advice+'</p>'+
      '<button class="btn btn-teal" style="margin-top:15px" onclick="window._unlock()">🔓 Unlock All Lessons</button></div>';
    document.getElementById('btnCheckDiag').style.display='none';
  };

  window._unlock = function(){ buildNav(); showSection('c1'); };

  // ---------- Render Lesson ----------
  function renderLesson(lesson){
    var html = '<div class="score-counter">'+
      '<span class="badge badge-'+lesson.badge.toLowerCase().replace('-','')+'">'+lesson.badge+'</span> '+
      '<strong>'+lesson.title+'</strong>'+
      '<span id="lessonScore_'+lesson.id+'" style="margin-left:12px;color:#0d9488;font-weight:700"></span></div>';

    // Grammar chart + theory
    html += '<div class="card"><h2>'+lesson.title+'</h2>'+
      '<p style="color:#0d9488;font-weight:600;margin-bottom:10px">'+lesson.subtitle+'</p>';
    if(lesson.chart) html += '<div class="chart-container">'+lesson.chart+'</div>';
    html += '<div class="tip-box">📝 <b>Language Note:</b> '+lesson.theory+'</div></div>';

    // Sections
    var qIdx=0;
    lesson.sections.forEach(function(sec){
      var typeClass = sec.type==='fb'?'type-fb':sec.type==='sn'?'type-sn':'';
      var labelClass = sec.type==='fb'?'label-fb':sec.type==='sn'?'label-sn':'label-mc';
      html += '<div class="card"><h3><span class="section-label '+labelClass+'">'+sec.label+'</span></h3>';
      sec.questions.forEach(function(q){
        if(sec.type==='fb') html += renderFB(lesson.id, qIdx, q);
        else html += renderMC(lesson.id, qIdx, q, typeClass);
        qIdx++;
      });
      html += '</div>';
    });

    html += '<div class="card" style="text-align:center">'+
      '<button class="btn btn-primary" onclick="window._checkL(\''+lesson.id+'\')">✅ Check All Answers</button> '+
      '<button class="btn btn-show" onclick="window._showA(\''+lesson.id+'\')" style="margin-left:10px">👁 Show All Answers</button></div>';
    mainEl.innerHTML = html;
  }

  function renderMC(pre, idx, q, cls){
    var h='<div class="question-block '+(cls||'')+'" id="qblock_'+pre+'_'+idx+'">';
    h+='<p class="q-text">'+(idx+1)+'. '+q.q+'</p><div class="options">';
    q.opts.forEach(function(o,j){
      h+='<label class="option-btn"><input type="radio" name="'+pre+'_'+idx+'" value="'+j+'" style="display:none">'+
        '<span>'+String.fromCharCode(65+j)+') '+o+'</span></label>';
    });
    h+='</div><div class="answer-reveal">✅ <b>Correct:</b> '+String.fromCharCode(65+q.ans)+') '+q.opts[q.ans]+'<br>📖 '+q.explain+'</div>';
    h+='<button class="btn btn-show" onclick="this.previousElementSibling.classList.toggle(\'show\')">💡 Show / Hide</button></div>';
    return h;
  }

  function renderFB(pre, idx, q){
    var h='<div class="question-block type-fb" id="qblock_'+pre+'_'+idx+'" data-answer="'+q.answer+'">';
    h+='<p class="q-text">'+(idx+1)+'. '+q.q+'</p>';
    h+='<div style="margin:8px 0"><input type="text" class="fill-input" id="fb_'+pre+'_'+idx+'" placeholder="Type your answer..." autocomplete="off" spellcheck="false"></div>';
    h+='<div class="answer-reveal">✅ <b>Correct:</b> '+q.answer+'<br>📖 '+q.explain+'</div>';
    h+='<button class="btn btn-show" onclick="this.previousElementSibling.classList.toggle(\'show\')">💡 Show / Hide</button></div>';
    return h;
  }

  // ---------- Check / Show ----------
  window._checkL = function(lid){
    var lesson=LESSONS.find(function(l){return l.id===lid;}), correct=0, total=0, qIdx=0;
    lesson.sections.forEach(function(sec){
      sec.questions.forEach(function(q){
        var block=document.getElementById('qblock_'+lid+'_'+qIdx);
        var reveal=block.querySelector('.answer-reveal');
        if(sec.type==='fb'){
          var inp=document.getElementById('fb_'+lid+'_'+qIdx);
          inp.readOnly=true;
          if(inp.value.trim().toLowerCase()===q.answer.toLowerCase()){correct++;inp.classList.add('correct-input');}
          else inp.classList.add('incorrect-input');
        } else {
          var sel=document.querySelector('input[name="'+lid+'_'+qIdx+'"]:checked');
          block.querySelectorAll('.option-btn').forEach(function(b,j){
            b.style.pointerEvents='none';
            if(j===q.ans) b.classList.add('correct');
            if(sel && +sel.value===j && j!==q.ans) b.classList.add('incorrect');
          });
          if(sel && +sel.value===q.ans) correct++;
        }
        reveal.classList.add('show');
        total++; qIdx++;
      });
    });
    var el=document.getElementById('lessonScore_'+lid);
    if(el) el.textContent=correct+'/'+total+' ✓';
  };

  window._showA = function(lid){
    var lesson=LESSONS.find(function(l){return l.id===lid;}), qIdx=0;
    lesson.sections.forEach(function(sec){
      sec.questions.forEach(function(q){
        var block=document.getElementById('qblock_'+lid+'_'+qIdx);
        var reveal=block.querySelector('.answer-reveal');
        if(sec.type==='fb'){
          var inp=document.getElementById('fb_'+lid+'_'+qIdx);
          inp.value=q.answer; inp.classList.add('correct-input');
        } else {
          block.querySelectorAll('.option-btn').forEach(function(b,j){if(j===q.ans)b.classList.add('correct');});
        }
        reveal.className='answer-reveal show right';
        qIdx++;
      });
    });
  };

  // Option click
  document.addEventListener('click', function(e){
    var label=e.target.closest('.option-btn');
    if(!label||label.style.pointerEvents==='none') return;
    var radio=label.querySelector('input[type="radio"]');
    if(!radio) return;
    radio.checked=true;
    label.closest('.question-block').querySelectorAll('.option-btn').forEach(function(b){b.classList.remove('selected');});
    label.classList.add('selected');
  });

  buildNav();
  showSection('diag');
})();
