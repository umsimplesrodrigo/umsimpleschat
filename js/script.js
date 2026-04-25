const chatBox = document.getElementById('chat-box');
const input = document.getElementById('prompt');
const btn = document.getElementById('sendBtn');

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('sendBtn');
    const input = document.getElementById('prompt');

    if (btn) {
        btn.addEventListener('click', sendMessage);
    }

    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});

function getTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ':' + 
           now.getMinutes().toString().padStart(2, '0');
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Mensagem copiada para o inventário!");
    });
}

function addMessage(text, sender) {
    const wrapper = document.createElement('div');
    wrapper.className = `msg-wrapper ${sender}`;
    
    const time = getTime();
    
    wrapper.innerHTML = `
        <div class="msg-content" title="Clique para copiar">
            ${text}
        </div>
        <div class="timestamp">${time}</div>
    `;
    
    wrapper.querySelector('.msg-content').onclick = () => copyText(text);

    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const text = input.value.trim();
    if (!text || btn.disabled) return;

    addMessage(text, 'user');
    input.value = '';
    btn.disabled = true;

    try {
        const response = await fetch('https://ia.umsimplesfdp.online/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'rodrigo',
                prompt: text,
                stream: false
            })
        });

        const data = await response.json();
        addMessage(data.response, 'ai');
    } catch (e) {
        addMessage("ERRO: CAMADA 5 OFFLINE.", 'ai');
    } finally {
        btn.disabled = false;
    }
}

btn.addEventListener('click', sendMessage);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});