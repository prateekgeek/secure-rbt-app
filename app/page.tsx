<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RBT Clinical Assistant</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&family=JetBrains+Mono&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .chat-container::-webkit-scrollbar { width: 5px; }
        .chat-container::-webkit-scrollbar-track { background: transparent; }
        .chat-container::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .glass { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); }
        .robot-glow { animation: pulse-blue 2s infinite; }
        @keyframes pulse-blue {
            0%, 100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4); }
            50% { box-shadow: 0 0 0 10px rgba(37, 99, 235, 0); }
        }
    </style>
</head>
<body class="bg-slate-100 h-screen flex flex-col overflow-hidden">

    <!-- Auth Overlay -->
    <div id="auth-screen" class="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center p-6">
        <div class="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border-t-8 border-blue-600">
            <div class="flex justify-center mb-6">
                <div class="bg-slate-100 p-4 rounded-2xl text-blue-600 border border-blue-100">
                    <i class="fas fa-terminal text-3xl"></i>
                </div>
            </div>
            <h2 class="text-2xl font-bold text-center text-slate-800 mb-2">Clinical Portal</h2>
            <p class="text-slate-400 text-[10px] text-center mb-6 uppercase tracking-[0.2em] font-black">Authorized Personnel Only</p>
            <div class="space-y-4">
                <div class="relative">
                    <input type="password" id="auth-input" placeholder="Clinic Access Code" 
                        class="w-full p-4 border bg-slate-50 rounded-xl text-center text-lg tracking-widest outline-none focus:ring-2 focus:ring-blue-500 font-mono transition-all">
                    <i class="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                </div>
                <button onclick="checkAuth()" class="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 active:scale-95 transition shadow-lg">
                    Unlock Terminal
                </button>
                <p id="auth-error" class="hidden text-red-500 text-center text-xs font-bold uppercase tracking-tighter pt-2">Invalid Access Code</p>
            </div>
            <div class="mt-8 text-[9px] text-slate-400 text-center leading-relaxed">
                SECURE ACCESS GRANTED VIA VERCEL ENV<br> ACCESS CODE: ABA2024
            </div>
        </div>
    </div>

    <!-- Header -->
    <header class="bg-slate-900 text-white px-4 py-4 flex justify-between items-center shadow-xl shrink-0">
        <div class="flex items-center gap-3">
            <div class="bg-blue-600 p-2.5 rounded-xl shadow-lg robot-glow">
                <i class="fas fa-robot text-white text-lg"></i>
            </div>
            <div>
                <h1 class="font-black text-sm leading-none tracking-tight">RBT FIELD ASSISTANT</h1>
                <p class="text-[9px] text-blue-400 uppercase tracking-widest font-black mt-1">2 AM Recovery Protocol Active</p>
            </div>
        </div>
        <button onclick="toggleInfo()" class="w-9 h-9 flex items-center justify-center hover:bg-slate-700 text-slate-400 rounded-full transition">
            <i class="fas fa-info-circle"></i>
        </button>
    </header>

    <!-- Info Panel (Scenario Section) -->
    <div id="info-panel" class="hidden bg-blue-50 border-b border-blue-100 p-4 text-xs text-blue-900 overflow-y-auto max-h-64">
        <h3 class="font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
            <i class="fas fa-clipboard-list"></i> Clinical Cheat Sheet
        </h3>
        <div class="space-y-3">
            <div>
                <p class="font-bold border-b border-blue-200 pb-1 mb-1 text-blue-700 uppercase">Scenario: 2 AM Robot Recovery</p>
                <p class="mb-2 italic">Instruction: Neutral extinction for bedtime non-compliance.</p>
                <ul class="space-y-1 list-disc pl-4">
                    <li><strong>No Eye Contact:</strong> Keep gaze neutral or slightly averted.</li>
                    <li><strong>Minimal Speech:</strong> Only say "Back to bed" in a flat tone once.</li>
                    <li><strong>The Robot Walk:</strong> Use calm, steady physical guidance to return child to bed.</li>
                    <li><strong>Zero Reinforcement:</strong> Do not react to protests, crying, or conversation.</li>
                </ul>
            </div>
        </div>
    </div>

    <!-- HIPAA Warning -->
    <div class="bg-amber-500 text-white px-2 py-1 flex items-center justify-center gap-2 shrink-0">
        <i class="fas fa-shield-halved text-[10px] animate-pulse"></i>
        <span class="text-[9px] font-black uppercase tracking-[0.2em]">Mandatory: Do Not Use PHI / Real Names</span>
    </div>

    <!-- Chat Area -->
    <main id="chat-window" class="flex-1 overflow-y-auto p-4 space-y-4 chat-container">
        <div class="flex justify-start">
            <div class="max-w-[85%] p-4 bg-white border border-slate-200 rounded-2xl rounded-tl-none shadow-sm text-sm text-slate-700">
                <p class="font-bold text-blue-600 mb-1">Bridge Established.</p>
                2 AM Recovery Protocol loaded. I am checking your Vercel credentials now...
            </div>
        </div>
    </main>

    <!-- Loading -->
    <div id="loader" class="hidden px-6 py-2">
        <div class="flex items-center gap-2">
            <div class="flex gap-1">
                <div class="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                <div class="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                <div class="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
            </div>
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Awaiting BCBA Input...</span>
        </div>
    </div>

    <!-- Input -->
    <footer class="p-4 bg-white border-t border-slate-200 glass shrink-0">
        <div class="max-w-4xl mx-auto flex gap-2">
            <input type="text" id="user-input" placeholder="Describe clinical hurdle..." 
                class="flex-1 p-4 bg-slate-100 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/30 text-sm transition-all"
                onkeypress="if(event.key === 'Enter') sendMessage()">
            <button id="send-btn" onclick="sendMessage()" class="bg-blue-600 text-white px-6 rounded-2xl hover:bg-blue-700 active:scale-95 transition shadow-lg">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    </footer>

    <script>
        /**
         * VERCEL ENVIRONMENT NOTE:
         * To use the Vercel Env Variable in a single HTML file, the simplest 
         * way is to either:
         * 1. Paste it here: const apiKey = "YOUR_KEY";
         * 2. Or, if using Vercel, rename this file to index.html and ensure
         * you aren't expecting the browser to magically see process.env.
         */
        const apiKey = ""; // <--- PASTE KEY HERE IF ENV VAR IS NOT PULLING THROUGH

        const CLINIC_CODE = "ABA2024";
        let conversationHistory = [];

        function checkAuth() {
            const input = document.getElementById('auth-input').value;
            if (input.toUpperCase() === CLINIC_CODE) {
                document.getElementById('auth-screen').style.display = 'none';
            } else {
                const err = document.getElementById('auth-error');
                err.classList.remove('hidden');
                setTimeout(() => err.classList.add('hidden'), 2000);
            }
        }

        function toggleInfo() {
            const panel = document.getElementById('info-panel');
            panel.classList.toggle('hidden');
        }

        function appendMessage(role, text) {
            const win = document.getElementById('chat-window');
            const div = document.createElement('div');
            div.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;
            
            const inner = document.createElement('div');
            inner.className = `max-w-[85%] p-4 rounded-2xl shadow-sm text-sm whitespace-pre-wrap ${
                role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
            }`;
            inner.innerText = text;
            
            div.appendChild(inner);
            win.appendChild(div);
            win.scrollTo({ top: win.scrollHeight, behavior: 'smooth' });
        }

        async function sendMessage() {
            const input = document.getElementById('user-input');
            const text = input.value.trim();
            if (!text) return;

            if (!apiKey || apiKey === "") {
                appendMessage('model', "ERROR: Vercel Env Variable not detected in browser. Please paste the key directly into the 'const apiKey' variable in the script if this is a private tool.");
                return;
            }

            input.value = "";
            appendMessage('user', text);
            conversationHistory.push({ role: "user", parts: [{ text }] });

            const loader = document.getElementById('loader');
            const sendBtn = document.getElementById('send-btn');
            loader.classList.remove('hidden');
            sendBtn.disabled = true;

            const systemPrompt = `You are a Senior BCBA Clinical Consultant.
            - Scenario active: 2 AM Robot Recovery.
            - Focus on neutral extinction, low social reinforcement, and safety.
            - Provide brief, tactical advice for RBTs.
            - No PHI. Use bullet points.`;

            const delays = [1000, 2000, 4000, 8000, 16000];
            let retryCount = 0;

            const performFetch = async () => {
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: conversationHistory,
                        systemInstruction: { parts: [{ text: systemPrompt }] }
                    })
                });

                if (!response.ok) throw new Error(`HTTP_${response.status}`);
                return await response.json();
            };

            const attemptRequest = async () => {
                try {
                    const data = await performFetch();
                    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
                    loader.classList.add('hidden');
                    sendBtn.disabled = false;
                    appendMessage('model', aiResponse);
                    conversationHistory.push({ role: "model", parts: [{ text: aiResponse }] });
                } catch (err) {
                    if (retryCount < delays.length) {
                        const delay = delays[retryCount++];
                        await new Promise(res => setTimeout(res, delay));
                        return attemptRequest();
                    } else {
                        loader.classList.add('hidden');
                        sendBtn.disabled = false;
                        appendMessage('model', "Connection failed. Please check if your Vercel Environment Variable matches the key name 'apiKey' or paste it directly.");
                    }
                }
            };

            attemptRequest();
        }
    </script>
</body>
</html>