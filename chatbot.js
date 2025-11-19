let chatState = {
    step: 0,
    userData: {}
};

const questions = [
    "Perfetto! Ora dimmi: che budget hai in mente? (es: 150.000€)",
    "Ottimo! In che zona stai cercando? (es: Verona Centro, Poiano...)",
    "Quando ti servirebbe la casa? (es: Subito, tra 3 mesi...)",
    "Quasi finito! Qual è il tuo nome?",
    "E il tuo numero di telefono?"
];

function openDemo() {
    document.getElementById('demo-section').style.display = 'flex';
    document.getElementById('user-input').focus();
}

function closeDemo() {
    document.getElementById('demo-section').style.display = 'none';
    chatState = { step: 0, userData: {} };
    document.getElementById('chat-messages').innerHTML = `
        <div class="bot-message">
            👋 Ciao! Sono ImmobilBot. Ti aiuto a trovare la casa perfetta.<br>
            Stai cercando di <strong>comprare</strong> o <strong>vendere</strong>?
        </div>
    `;
}

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    saveAnswer(message);
    
    setTimeout(() => {
        if (chatState.step < questions.length) {
            addMessage(questions[chatState.step], 'bot');
            chatState.step++;
        } else {
            finishChat();
        }
    }, 800);
}

function addMessage(text, type) {
    const messagesDiv = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'bot' ? 'bot-message' : 'user-message';
    messageDiv.innerHTML = text;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function saveAnswer(answer) {
    const keys = ['action', 'budget', 'zone', 'timing', 'name', 'phone'];
    if (chatState.step === 0) {
        chatState.userData[keys[0]] = answer;
    } else {
        chatState.userData[keys[chatState.step]] = answer;
    }
}

function finishChat() {
    addMessage(`
        🎉 Perfetto ${chatState.userData.name}!<br><br>
        Ho tutte le informazioni:<br>
        📍 Zona: ${chatState.userData.zone}<br>
        💰 Budget: ${chatState.userData.budget}<br>
        📅 Quando: ${chatState.userData.timing}<br><br>
        Un nostro agente ti contatterà al ${chatState.userData.phone} entro 24h!<br><br>
        <small style="color:#888">
        (Questa è una demo. In produzione i dati andrebbero all'agenzia)
        </small>
    `, 'bot');
    
    console.log('Lead captured:', chatState.userData);
}

function openForm() {
    document.getElementById('form-section').style.display = 'flex';
}

function closeForm() {
    document.getElementById('form-section').style.display = 'none';
}

function submitForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    console.log('Form submitted:', data);
    
    document.getElementById('contact-form').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
    
    setTimeout(() => {
        closeForm();
        document.getElementById('contact-form').style.display = 'block';
        document.getElementById('form-success').style.display = 'none';
        e.target.reset();
    }, 3000);
}
