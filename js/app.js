window.addEventListener("load",function(){document.body.classList.remove("preload")});const themeToggle=document.getElementById("theme-toggle"),html=document.documentElement,darkIcon=document.getElementById("theme-toggle-dark-icon"),lightIcon=document.getElementById("theme-toggle-light-icon"),currentTheme=localStorage.getItem("theme");currentTheme==="dark"?(html.classList.add("dark"),darkIcon.classList.remove("hidden")):currentTheme==="light"?(html.classList.remove("dark"),lightIcon.classList.remove("hidden")):window.matchMedia("(prefers-color-scheme: dark)").matches?(html.classList.add("dark"),darkIcon.classList.remove("hidden"),localStorage.setItem("theme","dark")):(lightIcon.classList.remove("hidden"),localStorage.setItem("theme","light")),themeToggle.addEventListener("click",function(){const e=html.classList.toggle("dark");localStorage.setItem("theme",e?"dark":"light"),darkIcon.classList.toggle("hidden"),lightIcon.classList.toggle("hidden")});const mobileMenuBtn=document.getElementById("mobile-menu-btn"),mobileMenu=document.getElementById("mobile-menu");mobileMenuBtn.addEventListener("click",function(){mobileMenu.classList.toggle("hidden")});const mobileLinks=mobileMenu.querySelectorAll("a");mobileLinks.forEach(e=>{e.addEventListener("click",()=>{mobileMenu.classList.add("hidden")})});const quizData=[{question:"Como \xE9 seu dia de trabalho?",options:[{text:"Fa\xE7o muitas tarefas repetitivas e administrativas",trilha:"operacional",emoji:"\u{1F4CA}"},{text:"Converso com clientes o dia todo",trilha:"comunicador",emoji:"\u{1F4AC}"},{text:"Estou come\xE7ando, sem experi\xEAncia profissional ainda",trilha:"talento",emoji:"\u{1F31F}"},{text:"Trabalho t\xE9cnico complexo (desenvolvimento, engenharia, etc)",trilha:"tecnico",emoji:"\u{1F4BB}"}]},{question:"Qual sua maior dor hoje?",options:[{text:"Falta de tempo, sobrecarga com trabalho manual",trilha:"operacional",emoji:"\u23F1\uFE0F"},{text:"Muitos clientes para atender, poucas convers\xF5es",trilha:"comunicador",emoji:"\u{1F4C9}"},{text:"Falta de portf\xF3lio e experi\xEAncia comprovada",trilha:"talento",emoji:"\u{1F4CB}"},{text:"Dificuldade de comunicar meu valor t\xE9cnico",trilha:"tecnico",emoji:"\u{1F5E3}\uFE0F"}]},{question:"O que voc\xEA mais quer conseguir?",options:[{text:"Produtividade e organiza\xE7\xEAo, trabalhar menos horas",trilha:"operacional",emoji:"\u2705"},{text:"Vender mais e atender melhor meus clientes",trilha:"comunicador",emoji:"\u{1F4B0}"},{text:"Conseguir minha primeira oportunidade profissional",trilha:"talento",emoji:"\u{1F3AF}"},{text:"Evoluir na carreira e ser reconhecido",trilha:"tecnico",emoji:"\u{1F4C8}"}]},{question:"Como voc\xEA aprende melhor?",options:[{text:"Passo a passo pr\xE1tico e direto ao ponto",trilha:"operacional",emoji:"\u{1F4DD}"},{text:"Casos reais e exemplos do dia a dia",trilha:"comunicador",emoji:"\u{1F4A1}"},{text:"Fazendo projetos do zero e praticando",trilha:"talento",emoji:"\u{1F6E0}\uFE0F"},{text:"Entendendo conceitos profundos e arquitetura",trilha:"tecnico",emoji:"\u{1F9E0}"}]},{question:"Em 3 meses voc\xEA quer ter:",options:[{text:"15 horas/semana livres e reconhecimento no trabalho",trilha:"operacional",emoji:"\u2B50"},{text:"3x mais clientes atendidos e vendas aumentadas",trilha:"comunicador",emoji:"\u{1F680}"},{text:"Portf\xF3lio completo e primeira oportunidade",trilha:"talento",emoji:"\u{1F393}"},{text:"Autoridade na \xE1rea e propostas de alto valor",trilha:"tecnico",emoji:"\u{1F451}"}]}];let currentQuestion=0,answers={operacional:0,comunicador:0,talento:0,tecnico:0},selectedOption=null;const quizContainer=document.getElementById("quiz-container"),quizResult=document.getElementById("quiz-result"),questionNumber=document.getElementById("question-number"),questionText=document.getElementById("question-text"),quizOptions=document.getElementById("quiz-options"),quizPrev=document.getElementById("quiz-prev"),quizNext=document.getElementById("quiz-next"),progressDots=document.querySelectorAll(".quiz-progress");function renderQuestion(){const e=quizData[currentQuestion];questionNumber.textContent=currentQuestion+1,questionText.textContent=e.question,quizOptions.innerHTML="",e.options.forEach((a,o)=>{const t=document.createElement("div");t.className="quiz-option p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl border-2 border-transparent hover:border-operacional",t.innerHTML=`
      <div class="flex items-center gap-3">
        <div class="text-2xl">${a.emoji}</div>
        <div class="flex-1 font-medium">${a.text}</div>
      </div>
    `,t.addEventListener("click",()=>selectOption(o,t)),quizOptions.appendChild(t)}),progressDots.forEach((a,o)=>{o<currentQuestion||o===currentQuestion?(a.classList.remove("bg-neutral-300","dark:bg-neutral-600"),a.classList.add("bg-operacional")):(a.classList.remove("bg-operacional"),a.classList.add("bg-neutral-300","dark:bg-neutral-600"))}),quizPrev.disabled=currentQuestion===0,quizNext.disabled=selectedOption===null,currentQuestion===quizData.length-1?quizNext.innerHTML="Ver Resultado \u2192":quizNext.innerHTML="Pr\xF3xima \u2192",selectedOption=null}function selectOption(e,a){quizOptions.querySelectorAll(".quiz-option").forEach(r=>{r.classList.remove("selected","border-operacional"),r.classList.add("border-transparent")}),a.classList.add("selected","border-operacional"),a.classList.remove("border-transparent"),selectedOption=e,quizNext.disabled=!1;const t=quizData[currentQuestion].options[e].trilha;answers[t]++}quizNext.addEventListener("click",()=>{selectedOption!==null&&(currentQuestion<quizData.length-1?(currentQuestion++,renderQuestion()):showResult())}),quizPrev.addEventListener("click",()=>{if(currentQuestion>0){const e=quizData[currentQuestion];if(selectedOption!==null){const a=e.options[selectedOption].trilha;answers[a]--}currentQuestion--,renderQuestion()}});function showResult(){let e=0,a="operacional";for(const[r,n]of Object.entries(answers))n>e&&(e=n,a=r);const t={operacional:{name:"Operacional Produtivo",color:"operacional",emoji:"\u{1F535}",chamada:"Pare de Perder Tempo com Tarefas Manuais",descricao:"Voc\xEA passa muito tempo em tarefas repetitivas e administrativas. Sua trilha ideal vai te ensinar a automatizar 80% do seu trabalho e recuperar 15-20 horas por semana.",resultados:["Automatizar 80% das tarefas repetitivas","Recuperar 15-20 horas por semana","Criar 10+ automa\xE7\xF5es funcionando sozinhas","Ganhar reconhecimento e promo\xE7\xEAo"],link:"trilhas/operacional.html"},comunicador:{name:"Comunicador Estrat\xE9gico",color:"comunicador",emoji:"\u{1F7E2}",chamada:"Atenda Mais, Venda Mais, Sem Perder a Qualidade",descricao:"Voc\xEA lida com clientes diariamente e perde oportunidades por falta de tempo. Sua trilha ideal vai te ensinar a atender 3x mais clientes e aumentar convers\xEAo em 50%.",resultados:["Atender 3x mais clientes no mesmo tempo","Aumentar suas vendas em 50%","Sistema de follow-up que nunca esquece","Nunca mais perder oportunidades"],link:"trilhas/comunicador.html"},talento:{name:"Talento Emergente",color:"talento",emoji:"\u{1F7E1}",chamada:"De Zero a Empreg\xE1vel em 60 Dias",descricao:"Voc\xEA est\xE1 come\xE7ando sua carreira e precisa de portf\xF3lio e experi\xEAncia. Sua trilha ideal vai te ensinar a construir 10 projetos reais e conseguir sua primeira oportunidade.",resultados:["Construir portf\xF3lio com 10 projetos reais","Presen\xE7a profissional no LinkedIn/GitHub","Dominar as habilidades mais procuradas","Conseguir primeira oportunidade profissional"],link:"trilhas/talento.html"},tecnico:{name:"T\xE9cnico Comunicador",color:"tecnico",emoji:"\u{1F7E0}",chamada:"Transforme Conhecimento T\xE9cnico em Autoridade",descricao:"Voc\xEA \xE9 excelente tecnicamente mas tem dificuldade de comunicar valor. Sua trilha ideal vai te ensinar a construir autoridade e receber propostas 2-3x mais valorizadas.",resultados:["Comunicar valor t\xE9cnico de forma clara","Construir autoridade reconhecida na \xE1rea","Receber propostas 2-3x mais valorizadas","Transi\xE7\xEAo: Executor \u2192 Consultor/L\xEDder"],link:"trilhas/tecnico.html"}}[a];quizContainer.classList.add("hidden"),quizResult.classList.remove("hidden"),quizResult.innerHTML=`
    <div class="text-center mb-8">
      <div class="text-6xl mb-4">${t.emoji}</div>
      <h3 class="text-3xl font-bold mb-2">Sua Trilha Ideal:</h3>
      <div class="text-4xl font-extrabold text-${t.color} mb-4">${t.name}</div>
      <p class="text-xl text-${t.color} font-semibold italic">"${t.chamada}"</p>
    </div>

    <div class="bg-${t.color}/10 dark:bg-${t.color}/20 p-6 rounded-xl mb-8">
      <p class="text-lg text-neutral-700 dark:text-neutral-300">
        ${t.descricao}
      </p>
    </div>

    <div class="mb-8">
      <h4 class="text-xl font-bold mb-4">Em 10 semanas voc\xEA vai:</h4>
      <ul class="space-y-3">
        ${t.resultados.map(r=>`
          <li class="flex items-start gap-3">
            <span class="text-${t.color} text-xl">\u2713</span>
            <span class="text-neutral-700 dark:text-neutral-300">${r}</span>
          </li>
        `).join("")}
      </ul>
    </div>

    <div class="flex flex-col sm:flex-row gap-4">
      <a href="${t.link}" class="flex-1 text-center px-8 py-4 bg-${t.color} text-white rounded-lg font-bold text-lg hover:opacity-90 transition-all">
        \u{1F680} Come\xE7ar Trilha ${t.name}
      </a>
      <button onclick="restartQuiz()" class="px-8 py-4 bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-lg font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-all">
        \u{1F504} Refazer Quiz
      </button>
    </div>

    <div class="mt-8 text-center text-sm text-neutral-600 dark:text-neutral-400">
      <p>\u{1F4A1} N\xEAo concorda com o resultado? Explore todas as <a href="#trilhas" class="text-${t.color} font-semibold hover:underline">4 trilhas dispon\xEDveis</a></p>
    </div>
  `,quizResult.scrollIntoView({behavior:"smooth",block:"center"})}function restartQuiz(){currentQuestion=0,answers={operacional:0,comunicador:0,talento:0,tecnico:0},selectedOption=null,quizContainer.classList.remove("hidden"),quizResult.classList.add("hidden"),renderQuestion(),quizContainer.scrollIntoView({behavior:"smooth",block:"center"})}renderQuestion();function marcarModuloConcluido(e,a){let o=JSON.parse(localStorage.getItem("fetd_progresso")||"{}");o[e]||(o[e]=[]),o[e].includes(a)||o[e].push(a),localStorage.setItem("fetd_progresso",JSON.stringify(o)),atualizarUIProgresso(e,a),mostrarMensagemSucesso(e,a)}function moduloConcluido(e,a){var t;return((t=JSON.parse(localStorage.getItem("fetd_progresso")||"{}")[e])==null?void 0:t.includes(a))||!1}function calcularProgresso(e){var t;let o=((t=JSON.parse(localStorage.getItem("fetd_progresso")||"{}")[e])==null?void 0:t.length)||0;return{concluidos:o,total:10,percentual:Math.round(o/10*100)}}function proximoModulo(e){let o=JSON.parse(localStorage.getItem("fetd_progresso")||"{}")[e]||[];for(let t=1;t<=10;t++)if(!o.includes(t))return t;return null}function atualizarUIProgresso(e,a){const o=document.getElementById("btn-concluir-modulo");o&&(o.innerHTML="\u2713 M\xF3dulo Conclu\xEDdo!",o.classList.remove("bg-operacional","hover:bg-blue-700"),o.classList.add("bg-green-600","cursor-not-allowed"),o.disabled=!0);const t=document.getElementById("progresso-info");if(t){const r=calcularProgresso(e);t.innerHTML=`
      <div class="text-sm text-neutral-600 dark:text-neutral-400">
        Progresso na trilha: <strong class="text-operacional">${r.percentual}%</strong> (${r.concluidos}/${r.total} m\xF3dulos)
      </div>
    `}}function mostrarMensagemSucesso(e,a){const o=calcularProgresso(e),t=proximoModulo(e),r=document.createElement("div");r.className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4",r.innerHTML=`
    <div class="bg-white dark:bg-neutral-800 rounded-2xl p-8 max-w-md w-full text-center animate-scale-in">
      <div class="text-6xl mb-4">\u{1F389}</div>
      <h3 class="text-2xl font-bold mb-2">Parab\xE9ns!</h3>
      <p class="text-neutral-600 dark:text-neutral-400 mb-6">
        Voc\xEA concluiu o <strong>M\xF3dulo ${a}</strong>!<br>
        Progresso: <strong class="text-operacional">${o.percentual}%</strong> (${o.concluidos}/${o.total})
      </p>
      ${t?`
        <a href="modulo-${String(t).padStart(2,"0")}.html" class="inline-block px-8 py-3 bg-operacional text-white rounded-lg font-semibold hover:bg-blue-700 transition-all mb-3">
          Ir para M\xF3dulo ${t} \u2192
        </a>
        <br>
      `:`
        <div class="text-green-600 font-bold text-lg mb-3">
          \u2713 Trilha 100% Completa!
        </div>
      `}
      <button onclick="this.parentElement.parentElement.remove()" class="px-6 py-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-all">
        Fechar
      </button>
    </div>
  `,document.body.appendChild(r),r.addEventListener("click",n=>{n.target===r&&r.remove()})}function inicializarProgressoModulo(){const e=document.getElementById("btn-concluir-modulo");if(!e)return;const a=e.dataset.trilha,o=parseInt(e.dataset.modulo);moduloConcluido(a,o)&&(e.innerHTML="\u2713 M\xF3dulo Conclu\xEDdo!",e.classList.remove("bg-operacional","hover:bg-blue-700"),e.classList.add("bg-green-600","cursor-not-allowed"),e.disabled=!0);const t=document.getElementById("progresso-info");if(t){const r=calcularProgresso(a);t.innerHTML=`
      <div class="text-sm text-neutral-600 dark:text-neutral-400">
        Progresso na trilha: <strong class="text-operacional">${r.percentual}%</strong> (${r.concluidos}/${r.total} m\xF3dulos)
      </div>
    `}e.addEventListener("click",()=>{e.disabled||marcarModuloConcluido(a,o)})}function inicializarBarraProgresso(){const e=document.getElementById("barra-progresso-trilha");if(!e)return;const a=e.dataset.trilha,o=calcularProgresso(a);e.innerHTML=`
    <div class="mb-6">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-semibold text-neutral-700 dark:text-neutral-300">Seu Progresso</span>
        <span class="text-sm font-bold text-operacional">${o.percentual}%</span>
      </div>
      <div class="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-3 overflow-hidden">
        <div class="bg-gradient-to-r from-operacional to-blue-600 h-full transition-all duration-500" style="width: ${o.percentual}%"></div>
      </div>
      <div class="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
        ${o.concluidos} de ${o.total} m\xF3dulos conclu\xEDdos
      </div>
    </div>
  `}function marcarModulosConcluidosLanding(){(JSON.parse(localStorage.getItem("fetd_progresso")||"{}")["operacional"]||[]).forEach(t=>{const r=document.querySelector(`[data-modulo="${t}"]`);if(r){const n=r.querySelector(".badge-status");n&&(n.textContent="CONCLU\xCDDO",n.classList.remove("bg-operacional/20","text-operacional"),n.classList.add("bg-green-600/20","text-green-600"));const s=r.querySelector("h3");if(s&&!s.querySelector(".check-icon")){const i=document.createElement("span");i.className="check-icon text-green-600 ml-2",i.textContent="\u2713",s.appendChild(i)}}})}document.addEventListener("DOMContentLoaded",()=>{inicializarProgressoModulo(),inicializarBarraProgresso(),marcarModulosConcluidosLanding()}),document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(a){a.preventDefault();const o=document.querySelector(this.getAttribute("href"));o&&o.scrollIntoView({behavior:"smooth",block:"start"})})});
