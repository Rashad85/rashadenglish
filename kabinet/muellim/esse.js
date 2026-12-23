/* Esse və Story yoxlama: saytın "Esse və Story yoxlama" bölməsindəki eyni meyarlar və qaydalar (DİM, A–D, 5 bal).
   Müəllim panelində işləyir. Mətn adsız LanguageTool xidmətinə göndərilir. */
const EsseYoxla = (() => {
  const CRIT = { op: { A: ["Tapşırığın yerinə yetirilməsi", 1], B: ["Mövzunun əhatəsi və məntiqi ardıcıllıq", 2], C: ["Qrammatik qaydalara əməl olunma", 1], D: ["Söz ehtiyatının müxtəlifliyi", 1] }, st: { A: ["Məzmun", 2], B: ["Ardıcıllıq", 1], C: ["Qrammatika", 1], D: ["Söz ehtiyatı", 1] } };
  var LTC={}, LTCAT={GRAMMAR:'Qrammatika',TYPOS:'Orfoqrafiya (yazılış)',PUNCTUATION:'Durğu işarəsi',CONFUSED_WORDS:'Qarışdırılan sözlər',COLLOCATIONS:'Söz birləşməsi',CASING:'Böyük / kiçik hərf',SEMANTICS:'Məna',MISC:'Digər',NONSTANDARD_PHRASES:'Qeyri-standart ifadə',TYPOGRAPHY:'Yazı qaydası'};
  var OPIN=/\b(in my opinion|i (strongly |firmly |really )?(think|believe|feel|agree|disagree|suppose|am sure|am convinced)|from my point of view|as far as i am concerned|personally,? i|it seems to me|i would say)\b/i;
  var REASON=/\b(firstly|first of all|first|secondly|second|thirdly|third|moreover|furthermore|in addition|additionally|besides|also|another reason|one reason|the main reason|what is more|on top of that)\b/gi;
  var EXAMPLE=/\b(for example|for instance|such as|like when|to illustrate)\b/gi;
  var CONTRAST=/\b(however|on the other hand|although|though|even though|but|nevertheless|whereas|despite|in spite of)\b/gi;
  var CONCL=/\b(in conclusion|to sum up|to conclude|all in all|in short|to summarize|to summarise|therefore|that is why|that's why|overall|finally|as a result|consequently)\b/i;
  var SEQ=/\b(first|firstly|at first|then|after that|afterwards|next|later|suddenly|meanwhile|soon|while|when|as soon as|before|after|finally|in the end|at last|eventually|at that moment|immediately|a few minutes later|the next day)\b/gi;
  var OPEN=/^(once upon a time|one (day|morning|evening|night|sunny day|summer|winter)|last (summer|winter|week|month|year|sunday|saturday|weekend)|it was|yesterday|a few (days|weeks|years) ago|many years ago|long ago|on (a|one)|in the morning)/i;
  var END=/\b(finally|in the end|at last|eventually|since then|from that day|never forget|happily|learned a lesson|learnt a lesson|that was|it was the best|went home)\b/i;
  var IRR='was were went saw came took had did made said told found ran felt thought got knew left gave began became brought bought caught fell heard kept lost met put sat stood woke wrote ate drank flew grew threw broke chose drove forgot hid hit hurt let lay paid read rode rang rose sang sank slept spoke spent stole swam taught tore understood won wore built sent sold shut shot shook sold could would'.split(' ');
  var STOP='a an the and or but if so to of in on at for with by from as is am are was were be been being it its this that these those i you he she we they me him her us them my your his our their not no do does did have has had will would can could should must may might very too also then than there here what which who when where why how all any some more most such only just about into over after before again'.split(' ');
  var BASE={went:'go',saw:'see',came:'come',took:'take',had:'have',made:'make',got:'get',ate:'eat',gave:'give',knew:'know',thought:'think',told:'tell',said:'say',found:'find',ran:'run',wrote:'write',bought:'buy',was:'be',were:'be',likes:'like',goes:'go',has:'have',does:'do',wants:'want',plays:'play',played:'play'};
  var UNC={informations:'information',advices:'advice',furnitures:'furniture',homeworks:'homework',knowledges:'knowledge',equipments:'equipment',childs:'children',peoples:'people',womans:'women',mans:'men',tooths:'teeth',foots:'feet',mouses:'mice',luggages:'luggage',breads:'bread',moneys:'money',newses:'news'};
  var PHR={'explain me':'explain to me','discuss about':'discuss','married with':'married to','despite of':'despite','listen music':'listen to music','according to me':'in my opinion'};
  function s3(v){v=v.toLowerCase();return v==='have'?'has':v==='do'?'does':v==='go'?'goes':/(s|sh|ch|x|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s'}
  function keepCase(src,out){return /^[A-Z]/.test(src)?out.charAt(0).toUpperCase()+out.slice(1):out}
  var V3='help|play|go|like|want|make|give|need|live|work|have|do|think|say|know|feel|teach|love|take|get|watch|read|study|try|come|use|spend|become|cost|eat|run|fall|see|cry|kick|jump|swim|walk|find|look|start|sit|stand|bring|catch|throw|fly|drink|sleep|buy|open|close|carry|pull|push|climb|ride';
  var NSG='the|a|an|this|that|his|her|my|our|their|your';
  var NN='boy|girl|man|woman|ball|dog|cat|child|kid|teacher|friend|family|father|mother|dad|mum|mom|brother|sister|grandmother|grandfather|baby|bird|bus|car|police|policeman|doctor|driver|student|pupil|team|sun|weather|day';
  /* [regex, qısa ad, izah, düzgün nümunə, düzəliş funksiyası] */
  var ERR=[
    [/(^|[^A-Za-z'])i(?=[\s,.'!?])/g,'“I” həmişə böyük hərflə yazılır','İngilis dilində “I” (mən) əvəzliyi cümlənin harasında olursa olsun, böyük hərflə yazılır.','I think that…',function(){return 'I'}],
    [/\b(\w+) \1\b/gi,'Eyni söz ard-arda iki dəfə yazılıb','Çox vaxt diqqətsizlikdən olur. Sözlərdən birini silin.','the the book → the book',function(m){return m[1]}],
    [/\bmore (better|worse|bigger|smaller|easier|happier|faster|older|younger|cheaper|larger|longer|shorter|stronger)\b/gi,'İkiqat müqayisə dərəcəsi','-er şəkilçili sifətin özü artıq müqayisə bildirir, əlavə “more” işlənmir. “More” yalnız uzun sifətlərlə işlənir (more interesting).','better, bigger, more important',function(m){return m[1]}],
    [/\bmost (best|worst|biggest|easiest|happiest)\b/gi,'İkiqat üstünlük dərəcəsi','-est (best, biggest) özü üstünlük dərəcəsidir, əlavə “most” işlənmir.','the best, the biggest',function(m){return m[1]}],
    [/\b(didn't|did not|doesn't|does not|don't|do not) (went|saw|came|took|had|made|got|ate|gave|knew|thought|told|said|found|ran|wrote|bought|was|were|likes|goes|has|does|wants|plays)\b/gi,'Köməkçi feildən sonra feilin əsas forması','do / does / did (və inkarı) zamanı və şəxsi özü göstərir, ona görə arxasınca gələn feil dəyişmir: 1-ci forma (go, see, have).','He didn’t go. She doesn’t like it.',function(m){return m[1]+' '+(BASE[m[2].toLowerCase()]||m[2])}],
    [/\b(he|she|it) (don't|do not|haven't|have not)\b/gi,'He / she / it ilə doesn’t, hasn’t','3-cü şəxs təkdə (he, she, it, my friend…) “do” → “does”, “have” → “has” olur.','He doesn’t know. She hasn’t come.',function(m){var x=m[2].toLowerCase();return m[1]+' '+(x==="don't"?"doesn't":x==='do not'?'does not':x==="haven't"?"hasn't":'has not')}],
    [new RegExp("\\b(he|she|it|everyone|everybody|nobody|somebody|sport|technology|music|the internet|(?:(?:"+NSG+") (?:\\w+ )?)?(?:"+NN+")) ("+V3+")\\b(?! to\\b)",'gi'),'3-cü şəxs təkdə feilə -s / -es artırılır','Present Simple-da mübtəda he, she, it və ya tək isim (my friend, sport) olduqda feil -s / -es alır: go → goes, have → has, study → studies.','My friend plays football. Sport helps us.',function(m){return m[1]+' '+s3(m[2])}],
    [/\b(people|children|students|teachers|parents|they|we) (is|was|has)\b/gi,'Cəm mübtəda ilə cəm feil','People, children, students cəmdir, ona görə is → are, was → were, has → have işlənir.','People are happy. Children have toys.',function(m){var x=m[2].toLowerCase();return m[1]+' '+(x==='is'?'are':x==='was'?'were':'have')}],
    [/\b(informations|advices|furnitures|homeworks|knowledges|equipments|childs|peoples|womans|mans|tooths|foots|mouses|luggages|breads|moneys|newses)\b/gi,'Səhv cəm forması','Bəzi isimlər sayılmayandır və -s qəbul etmir (information, advice, homework), bəzilərinin isə xüsusi cəm forması var (child → children, man → men).','much information, a lot of homework, two children',function(m){return keepCase(m[0],UNC[m[0].toLowerCase()])}],
    [/\b(can|must|should|could|will|may|might) to\b/gi,'Modal feildən sonra “to” işlənmir','can, must, should, will, may… modal feillərindən sonra feil “to”suz, birbaşa gəlir.','We can go. You must study.',function(m){return m[1]}],
    [/\b(can|must|should|could|will|may|might) (goes|plays|does|has|went|played|likes)\b/gi,'Modal feildən sonra feilin əsas forması','Modal feildən sonra feil heç bir şəkilçi almır və keçmiş zamanda olmur.','She can play. He will go.',function(m){return m[1]+' '+(BASE[m[2].toLowerCase()]||m[2])}],
    [/\ba (?=[aeio]\w)/gi,'Sait səsdən əvvəl “an”','Sait səslə başlayan sözdən əvvəl “a” yox, “an” işlənir.','an apple, an idea, an old man',function(m){return keepCase(m[0],'an ')}],
    [/\b(explain me|discuss about|married with|despite of|listen music|according to me)\b/gi,'Səhv söz birləşməsi','Bu ifadə ingilis dilində başqa cür işlənir (Azərbaycan dilindən hərfi tərcümə olunub).','explain to me, discuss the topic, listen to music, in my opinion',function(m){return PHR[m[0].toLowerCase()]||m[0]}],
    [/\bsince (\d+|two|three|four|five|six|ten|many|several) (years|days|months|weeks|hours)\b/gi,'Müddət bildirəndə “for”','“for” müddəti (3 il, 2 həftə), “since” isə başlanğıc nöqtəsini (2020-dən, Bazar ertəsindən) bildirir.','for 3 years, since 2020',function(m){return 'for '+m[1]+' '+m[2]}],
    [/ {2,}/g,'Artıq boşluq','Sözlər arasında bir boşluq qoyulur.','',function(){return ' '}],
    [/ [,.!?;:]/g,'Durğu işarəsindən əvvəl boşluq','Vergül, nöqtə və digər durğu işarələri əvvəlki sözə bitişik yazılır, boşluq ondan sonra qoyulur.','Firstly, sport is good.',function(m){return m[0].trim()}]
  ];
  function words(t){return (t.match(/[A-Za-z][A-Za-z'’-]*/g)||[])}
  function sentences(t){return t.split(/(?<=[.!?])\s*(?=[A-Z"“])|(?<=[.!?])\s+/).map(function(s){return s.trim()}).filter(Boolean)}
  function fmt(x){return (Math.round(x*100)/100).toString()}
  var LTAZ={
    MORFOLOGIK_RULE_EN_GB:['Söz səhv yazılıb','Sözün yazılışını yoxlayın. Düzgün variant göstərilib.'],
    HE_VERB_AGR:['Mübtəda ilə feilin uzlaşması','He / she / it ilə feil 3-cü şəxs təkdə olur: does, has, goes.'],
    IT_VBZ:['Mübtəda ilə feilin uzlaşması','It / he / she ilə Present Simple-da feil -s alır: it helps.'],
    NON3PRS_VERB:['Mübtəda ilə feilin uzlaşması','Cəm mübtəda (they, people) ilə feil -s almır.'],
    MANY_NN:['“many” + cəm isim','“many” sayılan isimlərin cəmi ilə işlənir: many reasons, many people.'],
    MUCH_COUNTABLE:['“much” / “many” fərqi','“much” sayılmayan, “many” sayılan isimlərlə işlənir.'],
    I_AM_VB:['“am” + feil','“I am agree” deyilmir; “agree” feildir: I agree.'],
    MUST_HAVE_TO:['Modal feildən sonra “to” işlənmir','must, can, should-dan sonra feil “to”suz gəlir.'],
    CONDITIONAL_CLAUSE:['Şərt cümləsi (if)','“if” hissəsində will işlənmir: If I have money, I will buy…'],
    EN_A_VS_AN:['“a” / “an”','Sait səsdən əvvəl “an”, samit səsdən əvvəl “a” işlənir.'],
    UPPERCASE_SENTENCE_START:['Cümlə böyük hərflə başlayır','Hər cümlənin ilk hərfi böyük yazılır.'],
    THERE_S_MANY:['“there is / there are”','Cəm isimlə “there are” işlənir: There are many reasons.'],
    DT_DT:['Ard-arda iki artikl','Artikl / təyinedicilərdən biri artıqdır.'],
    PRP_PAST_PART:['Feil forması','Bu yerdə feilin forması düzgün deyil (köməkçi feil çatışmır və ya artıqdır).'],
    BEEN_PART_AGREEMENT:['Feil forması','have/has been-dən sonra feilin 3-cü forması və ya -ing forması gəlir.'],
    SENT_START_CONJUNCTIVE_LINKING_ADVERB_COMMA:['Bağlayıcıdan sonra vergül','Firstly, However, Moreover kimi sözlərdən sonra vergül qoyulur.'],
    COMMA_COMPOUND_SENTENCE:['Mürəkkəb cümlədə vergül','İki müstəqil cümlə “and / but / so” ilə birləşəndə əvvəl vergül qoyulur.'],
    POSSESSIVE_APOSTROPHE:['Yiyəlik apostrofu','Yiyəlik bildirəndə apostrof işlənir: my friend’s book.'],
    MOST_SOME_OF_NNS:['“most of” / “some of”','“most of / some of”dan sonra the, my və s. gəlir və isim cəmdə olur.'],
    PERS_PRONOUN_AGREEMENT:['Mübtəda ilə feilin uzlaşması','Şəxs əvəzliyi ilə feil uzlaşmır.'],
    AGREEMENT_SENT_START:['Mübtəda ilə feilin uzlaşması','Mübtəda ilə feil şəxsə və kəmiyyətə görə uzlaşmalıdır.'],
    ENGLISH_WORD_REPEAT_RULE:['Eyni söz iki dəfə','Sözlərdən birini silin.'],
    WHITESPACE_RULE:['Artıq boşluq','Sözlər arasında bir boşluq qoyulur.'],
    SENTENCE_WHITESPACE:['Nöqtədən sonra boşluq','Cümlə bitəndən sonra (nöqtə, sual, nida işarəsindən sonra) boşluq qoyulur: day. He went…'],
    COMMA_PARENTHESIS_WHITESPACE:['Vergül / nöqtə ətrafında boşluq','Vergül və nöqtə əvvəlki sözə bitişik yazılır, boşluq ondan SONRA qoyulur: park, and…'],
    EN_QUOTES:['Dırnaq işarəsi','Dırnaq işarələrini düzgün qoyun.']
  };
  var SKIPCAT=/^(PUNCTUATION|TYPOGRAPHY|STYLE|REDUNDANCY|PLAIN_ENGLISH|BRITISH_ENGLISH|AMERICAN_ENGLISH|REPETITIONS_STYLE|TEXT_ANALYSIS)$/;
  function ltCheck(t,cb){ if(LTC[t]) return cb(LTC[t]);
    var c=new AbortController(), tm=setTimeout(function(){c.abort()},12000);
    fetch('https://api.languagetool.org/v2/check',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'language=en-GB&level=default&text='+encodeURIComponent(t)})
      .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){clearTimeout(tm);LTC[t]=j.matches||[];cb(LTC[t])}).catch(function(){clearTimeout(tm);cb(null)});
  }
  function hesabla(t, kind, ext) {
    var W=words(t), wc=W.length, S=sentences(t), low=t.toLowerCase(), good=[], bad=[], marks=[];
    var paras=t.split(/\n\s*\n/).filter(function(p){return p.trim()}).length;
    
    /* grammar/mechanics */
    var errs=[];
    ERR.forEach(function(e,ri){if(ri>=ERR.length-2)return;var re=new RegExp(e[0].source,e[0].flags.indexOf('g')<0?e[0].flags+'g':e[0].flags),m;
      while((m=re.exec(t))){ var pre=(ri===0&&m[1]!=null)?m[1].length:0, st=m.index+pre, en=m.index+m[0].length; if(en>st){var mm=m.slice();if(ri===0)mm[0]=m[0].slice(pre);errs.push({s:st,e:en,msg:e[1],r:ri,fix:e[4](mm)});marks.push([st,en,'bad'])} if(m[0].length===0)re.lastIndex++; }});
    S.forEach(function(s){ if(/^[a-z]/.test(s)){var i=t.indexOf(s),w0=s.match(/^\S+/)[0];errs.push({s:i,e:i+w0.length,msg:'Cümlə böyük hərflə başlayır',r:'cap',fix:w0.charAt(0).toUpperCase()+w0.slice(1)});marks.push([i,i+w0.length,'bad'])} });
    if(false) errs.push({s:t.length-1,e:t.length,msg:'Cümlənin sonunda nöqtə',r:'end',fix:''});
    if(ext&&ext.length){ ext.forEach(function(m){ var cat=m.rule&&m.rule.category&&m.rule.category.id||'MISC', id=m.rule&&m.rule.id||'';
        if(SKIPCAT.test(cat)||/WHITESPACE|COMMA|PUNCT|QUOTE/.test(id)) return; var st=m.offset,en=m.offset+m.length, w=t.slice(st,en);
        if(cat==='TYPOS'&&/^[A-ZƏ]/.test(w)) return; /* xüsusi adlar */
        if(errs.some(function(e){return st<e.e&&en>e.s})) return;
        var az=LTAZ[id]||LTAZ[id.replace(/_\d+$/,'')], rep=(m.replacements||[]).slice(0,2).map(function(r){return r.value}).join(' / ');
        if(rep&&rep.replace(/\s/g,'')===w.replace(/\s/g,'')){ var ns=st; while(ns>0&&st-ns<8&&!/\s/.test(t.charAt(ns-1))) ns--; rep=t.slice(ns,st)+(m.replacements[0].value); w=t.slice(ns,en); st=ns; }
        var key=az?az[0]:(LTCAT[cat]||'Qrammatika')+(m.shortMessage?' — '+m.shortMessage:'');
        errs.push({s:st,e:en,msg:key,r:'lt',cat:cat,id:id,fix:rep,why:az?az[1]:'',en:m.message}); marks.push([st,en,'bad']); }); }
    /* struktur: çox uzun cümlələr */
    S.forEach(function(x){var n=words(x).length;if(n>40){bad.push('Çox uzun cümlə ('+n+' söz): “'+x.slice(0,40)+'…” — iki cümləyə bölün')}});
    /* linkers */
    function count(re){var n=0;low.replace(re,function(m,_,o){n++;return m});return n}
    function markRe(re){var r=new RegExp(re.source,'gi'),m;while((m=r.exec(t))){marks.push([m.index,m.index+m[0].length,'ok']);if(!m[0].length)r.lastIndex++}}
    var A=0,B=0,C=0,D=0;
    /* D: vocabulary */
    var PROP={}; (t.match(/[^.!?\s]\s+[A-Z][a-z]+/g)||[]).forEach(function(x){var n=x.trim().split(/\s+/).pop().toLowerCase(); if(n!=='i') PROP[n]=1});
    (t.match(/\b[A-Z][a-z]+/g)||[]).forEach(function(n){ if(t.indexOf(n.toLowerCase())<0&&!/^(The|They|He|She|It|We|His|Her|Their|Then|When|First|Firstly|Finally|Suddenly|Last|One|After|In|On|At|But|And|So|There|This|That|A|An|My|Our|Secondly|Moreover|However|To|For|Some|Many|Also)$/.test(n)) PROP[n.toLowerCase()]=1 });
    var PRON=/^(he|she|it|they|him|her|them|his|hers|its|their|theirs|you|your|we|our|us|me|my|i|boy|girl|man|woman|children|child|kids?|friends?|ball|dog|cat|family|mother|father|brother|sister|students?|school|people|uniforms?)$/;
    var content=W.map(function(w){return w.toLowerCase().replace(/[’']s$/,'')}).filter(function(w){return STOP.indexOf(w)<0&&w.length>2&&!PROP[w]&&!(kind==='st'&&PRON.test(w))});
    var uniq={};content.forEach(function(w){uniq[w]=(uniq[w]||0)+1});
    var ttr=content.length?Object.keys(uniq).length/content.length:0;
    var overused=Object.keys(uniq).filter(function(w){return uniq[w]>=(kind==='st'?5:4)&&!/^(students?|school|people|uniforms?|children)$/.test(w)});
    var longw=content.filter(function(w){return w.length>=8}).length/Math.max(1,content.length);
    D=Math.min(1,(ttr>=.75?.7:ttr>=.62?.55:ttr>=.5?.4:.2)+(longw>.18?.3:longw>.1?.2:.1)-(overused.length?.15:0));
    if(ttr>=.62) good.push('Söz ehtiyatı müxtəlifdir'); else bad.push('Eyni sözlər çox təkrarlanır, sinonimlərdən istifadə edin');
    if(overused.length) bad.push('Çox təkrarlanan sözlər: '+overused.slice(0,4).join(', '));
    /* C */
    var types={};errs.forEach(function(e){types[e.msg]=1});var nT=Object.keys(types).length;C=Math.max(0,1-nT*0.17);
    if(!errs.length) good.push('Mexaniki və tipik qrammatik səhv tapılmadı');
    var zeroAll=false, OFF={}, PEN=0, PENTXT='';
    if(kind==='op'){
      var first=S[0]||'', last=S[S.length-1]||'';
      var hasOp=OPIN.test(low), opFirst=OPIN.test(first.toLowerCase())||/\b(should|must|agree|disagree|better|believe)\b/i.test(first);
      var rs=count(REASON), ex=count(EXAMPLE), ct=count(CONTRAST), cc=CONCL.test(last.toLowerCase())||CONCL.test(S.slice(-2).join(' ').toLowerCase());
      var other=/\b(some people (think|believe|say|argue|claim)|others (think|believe|say|argue)|on the other hand|opponents|critics|it is true that|admittedly)\b/i.test(low)||ct>=1;
      var sub=(low.match(/\b(because|since|which|who|whose|where|when|if|although|though|while|so that|unless|that)\b/g)||[]).length;
      var avgS=wc/Math.max(1,S.length), links=rs+ex+ct+(cc?1:0);
      var nonEn=(t.match(/[əğıöüşçƏĞÖÜŞÇа-яА-Я]/g)||[]).length>wc*.3;
      markRe(OPIN);markRe(REASON);markRe(EXAMPLE);markRe(CONTRAST);markRe(CONCL);
      var parts=(opFirst?1:0)+(rs>=1?1:0)+(cc?1:0);
      /* A */
      if(wc<70||nonEn||parts===0||(!hasOp&&rs===0)) A=0;
      else if(wc>=100&&parts===3&&links>=3&&paras<=1) A=1;
      else A=.5;
      if(wc<70) bad.push('Həcm '+wc+' sözdür — 70-dən azdır: A = 0, buna görə yekun bal 0 (Qeyd 2)');
      else if(wc<100) bad.push('Həcm '+wc+' sözdür — minimum 100 söz olmalıdır (A meyarı 0,5)');
      else good.push('Həcm şərtə uyğundur ('+wc+' söz)');
      if(hasOp) good.push('Fikriniz aydın bildirilib'); else bad.push('Öz fikrinizi açıq bildirin: “In my opinion…”, “I strongly believe…”');
      if(opFirst) good.push('Topic sentence (əsas fikir) var'); else bad.push('Birinci cümlə topic sentence olsun və əsas fikri bildirsin');
      if(cc) good.push('Yekun fikir (nəticə cümləsi) var'); else bad.push('Sonda yekun fikir yazın: “To sum up…”, “In conclusion…”');
      if(paras>1) bad.push('Opinion paragraph bir abzasdan ibarət olmalıdır');
      /* B */
      if(rs>=2&&ex>=1&&other&&links>=4) B=2;
      else if(rs>=1||ex>=1||links>=2) B=1;
      else B=0;
      if(rs>=2) good.push('Azı iki arqument bağlayıcılarla verilib ('+rs+')'); else bad.push('Azı 2 aydın arqument yazın: Firstly…, Secondly…, Moreover…');
      if(ex) good.push('Fikir nümunə ilə əsaslandırılıb'); else bad.push('Fikri sadə nümunə ilə əsaslandırın: “For example…”');
      if(other) good.push('Qarşı tərəf də qeyd olunub (lehinə və əleyhinə)'); else bad.push('B=2 üçün həm lehinə, həm əleyhinə tərəfi qeyd edin: “However, some people think…”');
      /* C */
      C=(nT<=1&&sub>=2&&avgS>=8)?1:(nT>=5||avgS<5)?0:.5;
      if(sub>=2) good.push('Mürəkkəb cümlələrdən istifadə olunub'); else bad.push('Mürəkkəb cümlələr qurun: because, which, who, although, if…');
      if(nT) bad.push('Fərqli qaydalara aid '+nT+' səhv növü tapıldı (eyni qaydaya aid təkrarlanan səhv 1 sayılır — Qeyd 4)');
      /* D */
      D=(ttr>=.68&&!overused.length&&longw>.12)?1:(ttr>=.5)?.5:0;
      if(A===0){zeroAll=true;OFF={B:1,C:1,D:1};}
    } else {
      var past=W.filter(function(w){w=w.toLowerCase();return /ed$/.test(w)&&w.length>3||IRR.indexOf(w)>=0}).length;
      var pres=W.filter(function(w){return /^(am|is|are|do|does|has|go|goes|come|comes|play|plays)$/i.test(w)}).length;
      var sqM=low.match(SEQ)||[], sq=sqM.length, sqU=Object.keys(sqM.reduce(function(o,x){o[x]=1;return o},{})).length;
      var op=OPEN.test(t.trim()), en=END.test(S.slice(-2).join(' ').toLowerCase());
      var names=(t.match(/(?:^|[^.!?]\s)([A-Z][a-z]{2,})/g)||[]).map(function(x){return x.trim().split(/\s/).pop()}).filter(function(x){return !/^(I|The|They|He|She|It|We|His|Her|Their|Then|When|First|Finally|Suddenly|Last|One|After|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|English|Baku)$/.test(x)});
      var dial=/["“”]/.test(t), adj=(low.match(/\b(happy|sad|beautiful|big|small|little|old|young|kind|angry|scared|afraid|excited|tired|hungry|sunny|rainy|cold|hot|warm|green|red|blue|favourite|favorite|delicious|funny|lovely|nice|great|wonderful|terrible|surprised|worried|careful|brave|quiet|loud|heavy|long|tall|new)\b/g)||[]).length;
      var sub=(low.match(/\b(because|when|while|so|but|and|that|who|which|where|if|after|before|as soon as|until)\b/g)||[]).length, avgS=wc/Math.max(1,S.length);
      var pastOk=past>=4&&past>pres*2;
      markRe(SEQ);
      /* Məzmun (2/1/0) */
      if(wc<20) A=0; else if(wc>=35&&pastOk&&names.length&&(adj>=2||dial)&&S.length>=4) A=2; else A=1;
      if(wc<20) bad.push('Həcm '+wc+' sözdür — 20-dən azdır: Məzmun = 0'); else if(wc<35) bad.push('Həcm '+wc+' sözdür — 2 bal üçün 35 söz və daha çox lazımdır'); else good.push('Həcm şərtə uyğundur ('+wc+' söz)');
      if(pastOk) good.push('Hekayə keçmiş zamanda yazılıb'); else bad.push('Hekayəni keçmiş zamanda yazın (went, saw, was…)');
      if(names.length) good.push('Qəhrəmanlara ad verilib ('+names.slice(0,3).join(', ')+')'); else bad.push('Yaradıcı olun: qəhrəmanlara ad verin (Ali, Leyla…)');
      if(adj>=2||dial) good.push('Detallar var (sifətlər, hisslər'+(dial?', dialoq':'')+')'); else bad.push('Detallar əlavə edin: hava, hisslər, rənglər, qısa dialoq — oxucu ətraflı məlumat almalıdır');
      /* Ardıcıllıq (1/0.5/0) */
      B=(sqU>=3&&(op||en)&&S.length>=4)?1:(sq>=1||S.length>=3)?.5:0;
      if(op) good.push('Hekayənin başlanğıcı var'); else bad.push('Başlanğıc yazın: “Last summer…”, “One day…”');
      if(sqU>=3) good.push('Hadisələr birləşdirici sözlərlə bağlanıb ('+sqU+' fərqli)'); else bad.push('Müxtəlif birləşdirici sözlər işlədin: First, Then, Suddenly, After that, Finally…');
      if(en) good.push('Hekayənin sonluğu var'); else bad.push('Sonluq yazın: “Finally…”, “In the end…”');
      /* Qrammatika (1/0.5/0) */
      C=(sub>=2&&avgS>=6)?1:(avgS>=4&&S.length>=2)?.5:0;
      if(sub>=3) good.push('Bağlayıcılarla mürəkkəb cümlələr qurulub'); else bad.push('Bağlayıcılarla mürəkkəb cümlələr qurun: because, when, while, so…');
      /* Söz ehtiyatı (1/0.5/0) */
      D=(ttr>=.62&&!overused.length)?1:(ttr>=.45)?.5:0;
      /* Cərimə */
      var MECH={0:1,14:1,15:1,cap:1,end:1}, nSp=0, nGL=0;
      errs.forEach(function(e){ if(e.r==='lt'){ if(e.cat==='TYPOS') nSp++; else if(!/^(PUNCTUATION|CASING|TYPOGRAPHY)$/.test(e.cat)&&e.id!=='WHITESPACE_RULE') nGL++; } else if(!MECH[e.r]) nGL++; });
      var nTot=nGL+(nSp>=3?1:0); PEN=nTot>=6?1:nTot>=3?.5:0;
      PENTXT='Cərimə: '+nGL+' qrammatik/leksik'+(nSp?' + '+nSp+' orfoqrafik'+(nSp>=3?' (→ +1 səhv)':' (nəzərə alınmır)'):'')+' səhv';
      if(PEN) bad.push(PENTXT+' → −'+fmt(PEN)+' bal. 0–2 səhv olsa cərimə yoxdur');
    }
    var sc={A:A,B:B,C:C,D:D}, tot=zeroAll?0:Math.max(0,sc.A+sc.B+sc.C+sc.D-PEN);
    var seen={}, errList=errs.filter(function(e){var k=e.msg+'|'+t.slice(e.s,e.e).toLowerCase();if(seen[k])return false;seen[k]=1;return true});
    return { bal: tot, sc: sc, sifir: zeroAll, soz: wc, yaxsi: good, zeif: bad, sehv: errList.map(function(e){return { soz: t.slice(e.s,e.e).trim(), duz: (e.fix||'').trim(), qayda: e.msg }}) };
  }
  /* metn → {bal 0–5, sc, soz, yaxsi, zeif, sehv, derin} */
  return { CRIT, yoxla(metn, kind) {
    const t = String(metn || "").replace(/\r/g, "").trim();
    if (words(t).length < 15) return Promise.resolve({ bal: 0, sc: { A: 0, B: 0, C: 0, D: 0 }, sifir: true, soz: words(t).length, yaxsi: [], zeif: [t ? "Mətn çox qısadır" : "Esse yazılmayıb"], sehv: [], derin: true });
    return new Promise(ok => ltCheck(t, r => ok({ ...hesabla(t, kind, r || []), derin: !!r })));
  } };
})();
