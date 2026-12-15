// Simulación educativa de experiencia conversacional; no es un LLM real.
const messages = document.querySelector('#messages');
const state = document.querySelector('#state');
const form = document.querySelector('#question-form');
const question = document.querySelector('#question');
const send = document.querySelector('#send');
const SOURCE = 'fuentes/servicios.md';
let timer = null;

function setState(name) {
  state.textContent = 'Estado: ' + name;
  state.className = 'state ' + ({'cargando':'loading','respuesta':'answer','error':'error'}[name] || '');
}

function renderMessage(text,kind,source,error,contact) {
  const box = document.createElement('div');
  box.className = 'message ' + kind;
  box.textContent = text;
  if(source) {
    const footer = document.createElement('span');
    footer.className = 'source';
    footer.append('Fuente: ');
    const link = document.createElement('a');
    link.href = SOURCE;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = source + ' ↗';
    footer.append(link);
    box.append(footer);
  }
  if(error) {
    const code = document.createElement('span');
    code.className = 'code';
    code.textContent = 'Código: ' + error;
    box.append(code);
  }
  if(contact) {
    const footer = document.createElement('span');
    footer.className = 'source';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'linkbutton';
    button.textContent = 'Solicitar ayuda de un asesor →';
    button.addEventListener('click',contactAdvisor);
    footer.append(button);
    box.append(footer);
  }
  messages.append(box);
  messages.scrollTop = messages.scrollHeight;
  return box;
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}

function answerFor(text) {
  const q = normalize(text);
  if(['precio','cuanto','cuesta','costo','vale','tarifa','horario','abren','cierran','disponibilidad','disponible'].some(word=>q.includes(word))) {
    return {text:'No tengo precios, horarios exactos ni disponibilidad verificados. Para evitar dar datos incorrectos, consulta con un asesor.',error:'SIN_DATOS_VERIFICADOS'};
  }
  if(['servicio','lavado','lavar','desinfeccion'].some(word=>q.includes(word))) {
    return {text:'En el catálogo de demostración aparecen lavado exterior, lavado completo, lavado premium y desinfección interior. Son opciones ilustrativas, no una oferta comercial confirmada.',source:'Catálogo de servicios del prototipo'};
  }
  if(['reserv','cita','agend','solicitud'].some(word=>q.includes(word))) {
    return {text:'La maqueta permite consultar servicios, pero no confirma citas ni envía solicitudes reales. Es necesario consultar la disponibilidad con una persona.',source:'Política de solicitudes del prototipo'};
  }
  if(['vehiculo','automovil','carro','camioneta','moto'].some(word=>q.includes(word))) {
    return {text:'El catálogo de ejemplo menciona automóviles, camionetas y motocicletas. La atención exacta para cada vehículo debe confirmarla un asesor.',source:'Vehículos contemplados en el prototipo'};
  }
  return {text:'No encuentro una fuente para responder esa pregunta. Puedes reformularla o solicitar ayuda de un asesor.',error:'SIN_FUENTE_VERIFICADA'};
}

function ask(text) {
  const value = text.trim();
  if(!value || timer !== null) return;
  document.querySelector('#welcome')?.remove();
  renderMessage(value,'user');
  question.value = '';
  question.disabled = true;
  send.disabled = true;
  setState('cargando');
  const loading = renderMessage('Pensando…','assistant');
  loading.setAttribute('aria-label','Pensando');
  timer = setTimeout(()=>{
    loading.remove();
    const answer = answerFor(value);
    if(answer.error) {
      renderMessage(answer.text,'error',null,answer.error,true);
      setState('error');
    } else {
      renderMessage(answer.text,'assistant',answer.source,null,false);
      setState('respuesta');
    }
    timer = null;
    question.disabled = false;
    send.disabled = false;
    question.focus();
  },900);
}

function contactAdvisor() {
  renderMessage('Este es un prototipo académico. Aún no se ha configurado un teléfono ni WhatsApp oficial; el botón de la versión final debe abrir el contacto verificado del negocio.','error',null,'CONTACTO_NO_CONFIGURADO',false);
  setState('error');
}

function reset() {
  if(timer !== null) clearTimeout(timer);
  timer = null;
  messages.innerHTML = '<div class="welcome" id="welcome"><span>✦</span><h3>¡Hola! Soy Brillo.</h3><p>¿Qué te gustaría saber sobre nuestros servicios?</p></div>';
  question.disabled = false;
  send.disabled = false;
  question.value = '';
  setState('vacío');
  question.focus();
}

form.addEventListener('submit',event=>{event.preventDefault();ask(question.value);});
document.querySelectorAll('[data-question]').forEach(button=>button.addEventListener('click',()=>ask(button.dataset.question)));
document.querySelector('#restart').addEventListener('click',reset);
document.querySelector('#advisor').addEventListener('click',contactAdvisor);