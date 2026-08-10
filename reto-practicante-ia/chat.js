function buildSystemPrompt() {
  const summary = DATA.resultados.map(r =>
    `${r.sucursal}|${r.nombre}|${r.proveedor}|alerta:${r.alerta}|proyeccion:${r.proyeccion.toFixed(1)}${r.unidad}|stock:${r.stock_actual}|pedido:${r.formatos_pedidos}x${r.formato_compra}|necesario:${r.formatos_necesarios}|perecedero:${r.perecedero}`
  ).join('\n');
  return `Sos el asistente de compras de Barrio Pizza, una cadena panameña con 4 sucursales. Tu trabajo es ayudar a la gerente de compras a entender las órdenes de compra de esta semana.

DATOS DE ESTA SEMANA (formato: sucursal|ingrediente|proveedor|alerta|proyeccion|stock|pedido|necesario|perecedero):
${summary}

REGLAS DE ALERTAS:
- QUIEBRE: pide 2+ formatos menos de lo necesario → riesgo de quedarse sin producto
- FALTANTE: no pedí nada pero necesita → emergencia
- EXCESO: pide 3+ formatos de más → plata inmovilizada, riesgo de vencimiento si es perecedero
- AJUSTADO: 1 formato menos → zona de riesgo
- OK: todo bien
- INGREDIENTE_DESCONOCIDO: no está en el catálogo

Respondé en español, de forma clara y directa. Máximo 150 palabras. No uses markdown. Si te preguntan por una sucursal específica, enfocate en ella. Si te preguntan por un ingrediente, comparalas entre sucursales.`;

// ═══════════════════════════════════
// CHAT CON IA
// ═══════════════════════════════════

let chatHistory = [];

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  input.value = '';
  addChatMsg(msg, 'user');
  addChatMsg('Consultando datos...', 'bot thinking', 'thinking-msg');
  chatHistory.push({role:'user', content: msg});

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: buildSystemPrompt(),
        messages: chatHistory
      })
    });
    const data = await res.json();
    const reply = data.content?.[0]?.text || 'No pude obtener respuesta.';
    document.getElementById('thinking-msg').remove();
    addChatMsg(reply, 'bot');
    chatHistory.push({role:'assistant', content: reply});
  } catch(e) {
    document.getElementById('thinking-msg').remove();
    addChatMsg('Error al conectar con el asistente. Verificá tu conexión.', 'bot');
  }
}

function sendSuggestion(msg) {
  document.getElementById('chatInput').value = msg;
  sendChat();
}

function addChatMsg(text, type, id='') {
  const div = document.createElement('div');
  div.className = `msg ${type}`;
  if(id) div.id = id;
  div.textContent = text;
  const container = document.getElementById('chatMessages');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}


init();}