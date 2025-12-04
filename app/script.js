// State Management
const state = {
    currentView: 'home',
    history: []
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const navButtons = document.querySelectorAll('.nav-btn');

// Views Data
const views = {
    home: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p style="font-size: 1.1rem; margin-bottom: 1rem;">
                        I know things are difficult right now. I am here to help you get through this moment.
                    </p>
                </div>
                
                <h2 style="margin: 20px 0 10px; font-size: 1.2rem; color: var(--secondary-color);">How are you feeling?</h2>
                
                <button class="btn btn-primary" onclick="navigateTo('panic')">
                    I am panicking / very scared
                </button>
                <button class="btn btn-secondary" onclick="navigateTo('shock')">
                    I am in shock / shaking
                </button>
                <button class="btn btn-secondary" onclick="navigateTo('talk')">
                    I want to talk / write
                </button>
                <button class="btn btn-accent" onclick="navigateTo('chat')">
                    Talk to Dr Joy (AI)
                </button>
            </div>
        `
    },

    // Module 1: Panic Flow (Breathing)
    panic: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p id="breath-instruction" style="font-size: 1.2rem; text-align: center; font-weight: 600; min-height: 60px;">
                        Let's breathe together.
                    </p>
                    <div id="breath-circle" class="breathing-circle"></div>
                </div>
                <button id="breath-btn" class="btn btn-primary" onclick="startBreathing()">Start</button>
                <button class="btn btn-secondary" onclick="navigateTo('home')">I feel better</button>
            </div>
        `
    },

    // Module 1: Shock Flow (Grounding)
    shock: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p>It is completely normal to feel numb or shaky right now.</p>
                </div>
                <div class="card">
                    <h3>Let's connect with reality</h3>
                    <p style="margin: 10px 0;">Look around you. Can you name 5 things you can see?</p>
                    <button class="btn btn-primary" onclick="navigateTo('shock_step2')">Done</button>
                </div>
            </div>
        `
    },
    shock_step2: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <h3>Feel the ground</h3>
                    <p style="margin: 10px 0;">Stomp your feet gently. Remind your body that the ground is solid.</p>
                    <button class="btn btn-primary" onclick="navigateTo('shock_step3')">Done</button>
                </div>
            </div>
        `
    },
    shock_step3: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <h3>Safety Check</h3>
                    <p style="margin: 10px 0;">Are you safe where you are right now?</p>
                    <button class="btn btn-success" onclick="navigateTo('home')">Yes</button>
                    <button class="btn btn-danger" onclick="navigateTo('module2')">No / Not sure</button>
                </div>
            </div>
        `
    },

    // Module 1: Talk Flow (Journaling)
    talk: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p>I'm listening. What happened?</p>
                    <textarea placeholder="Type here..."></textarea>
                    <button class="btn btn-primary" onclick="navigateTo('talk_2')">Next</button>
                </div>
            </div>
        `
    },
    talk_2: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p>Thank you for sharing. What is scaring you the most right now?</p>
                    <textarea placeholder="Type here..."></textarea>
                    <button class="btn btn-primary" onclick="navigateTo('talk_3')">Next</button>
                </div>
            </div>
        `
    },
    talk_3: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <p>Is there anyone you could send a message to or call right now?</p>
                    <textarea placeholder="Name of person..."></textarea>
                    <button class="btn btn-primary" onclick="navigateTo('home')">Done</button>
                </div>
            </div>
        `
    },

    // Chat Companion View
    chat: {
        render: () => `
            <div class="fade-in" style="height: 100%; display: flex; flex-direction: column;">
                <div class="card" style="flex: 1; display: flex; flex-direction: column; margin-bottom: 10px; padding: 10px;">
                    <div id="chat-history" style="flex: 1; overflow-y: auto; padding: 10px; display: flex; flex-direction: column; gap: 10px;">
                        <div class="chat-bubble bot">
                            Hello. I am Dr Joy. I am here to listen. You can type or speak to me.
                        </div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <input type="text" id="chat-input" placeholder="Type here..." style="flex: 1; margin-bottom: 0;">
                    <button onclick="toggleVoice()" id="voice-btn" class="btn btn-secondary" style="width: auto; margin-bottom: 0; padding: 12px; font-size: 1.2rem;">
                        🎤
                    </button>
                    <button onclick="sendMessage()" class="btn btn-primary" style="width: auto; margin-bottom: 0; padding: 12px;">
                        Send
                    </button>
                </div>
                <button class="btn btn-secondary" onclick="navigateTo('home')" style="margin-top: 10px;">Back</button>
            </div>
        `,
        onMount: () => {
            document.getElementById('chat-input').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendMessage();
            });
        }
    },

    // Module 2: Local Aid
    module2: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <h2>Find help near me</h2>
                    <p style="margin-bottom: 16px;">Let's find the right help for you.</p>
                    
                    <label style="display:block; margin-bottom: 8px; font-weight: 600;">Which country are you in?</label>
                    <select id="country-select" style="width: 100%; padding: 12px; margin-bottom: 16px; border-radius: 8px; border: 1px solid #ddd;">
                        <option value="">Select Country...</option>
                        <option value="martinique">Martinique</option>
                        <option value="guadeloupe">Guadeloupe</option>
                        <option value="haiti">Haiti</option>
                        <option value="dominican_republic">Dominican Republic</option>
                        <option value="jamaica">Jamaica</option>
                        <option value="other">Other</option>
                    </select>

                    <label style="display:block; margin-bottom: 8px; font-weight: 600;">What do you need?</label>
                    <select id="type-select" style="width: 100%; padding: 12px; margin-bottom: 20px; border-radius: 8px; border: 1px solid #ddd;">
                        <option value="">Select Type...</option>
                        <option value="medical">Medical Emergency</option>
                        <option value="shelter">Shelter / Safe Place</option>
                        <option value="psych">Psychological Help</option>
                        <option value="food">Food / Water</option>
                    </select>

                    <button class="btn btn-primary" onclick="findHelp()">Find Help</button>
                </div>
                <div id="results-area"></div>
            </div>
        `
    },
    // Module 3: Family Guidance
    module3: {
        render: () => `
            <div class="fade-in">
                <div class="card">
                    <h2>Helping my family</h2>
                    <p style="margin-bottom: 16px;">Who do you need help with?</p>
                    
                    <button class="btn btn-secondary" onclick="showFamilyGuide('child_0_6')">Child (0-6 years)</button>
                    <button class="btn btn-secondary" onclick="showFamilyGuide('child_7_12')">Child (7-12 years)</button>
                    <button class="btn btn-secondary" onclick="showFamilyGuide('teen')">Teenager (13-18)</button>
                    <button class="btn btn-secondary" onclick="showFamilyGuide('adult')">Adult Family Member</button>
                    <button class="btn btn-secondary" onclick="showFamilyGuide('elderly')">Elderly / Vulnerable</button>
                </div>
                
                <div class="card" style="border-left: 5px solid var(--danger-color); background-color: #fff5f5;">
                    <h3 style="color: var(--danger-color);">⚠️ When to seek help</h3>
                    <ul style="margin-left: 20px; margin-top: 10px; font-size: 0.9rem;">
                        <li>Prolonged silence or refusal to speak</li>
                        <li>Violent behavior or self-harm</li>
                        <li>Mentioning wanting to die</li>
                    </ul>
                    <button class="btn btn-danger" onclick="navigateTo('module2')" style="margin-top: 10px;">Find Professional Help</button>
                </div>
            </div>
        `
    },
    family_guide: {
        render: () => {
            const profile = state.familyProfile;
            const data = familyData[profile];
            if (!data) return '<p>Error loading guide.</p>';

            return `
            <div class="fade-in">
                <button class="nav-btn" onclick="navigateTo('module3')" style="margin-bottom: 10px;">← Back to list</button>
                <div class="card">
                    <h2>${data.title}</h2>
                    <div style="margin-top: 20px;">
                        <h3 style="color: var(--secondary-color);">💡 Advice</h3>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            ${data.advice.map(item => `<li style="margin-bottom: 8px;">${item}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                        <h3 style="color: var(--accent-color);">🎈 Activity</h3>
                        <p style="font-weight: 600; margin-top: 5px;">${data.activity.title}</p>
                        <p>${data.activity.desc}</p>
                    </div>
                </div>
                <p style="text-align: center; color: var(--text-light); font-size: 0.9rem; margin-top: 20px;">
                    You are doing a great job just by being here.
                </p>
            </div>
            `;
        }
    }
};

// Navigation Function
function navigateTo(viewName) {
    console.log(`Navigating to ${viewName}`);

    // If view doesn't exist in our map, check if it's a module
    if (!views[viewName]) {
        console.warn(`View ${viewName} not found`);
        return;
    }

    state.currentView = viewName;
    render();
    updateNav();
}

// Render Function
function render() {
    const view = views[state.currentView];
    if (view) {
        mainContent.innerHTML = view.render();
    }
}

// Update Navigation State
function updateNav() {
    navButtons.forEach(btn => {
        const target = btn.dataset.target;
        if (target === state.currentView) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Breathing Logic
function startBreathing() {
    const instruction = document.getElementById('breath-instruction');
    const circle = document.getElementById('breath-circle');
    const btn = document.getElementById('breath-btn');

    if (!instruction || !circle) return;

    btn.style.display = 'none'; // Hide start button

    let cycles = 0;
    const maxCycles = 3;

    function breatheCycle() {
        if (cycles >= maxCycles) {
            instruction.innerText = "You did great.";
            circle.className = 'breathing-circle';
            btn.style.display = 'block';
            btn.innerText = 'Do it again';
            return;
        }

        // Inhale (4s)
        instruction.innerText = "Breathe in... 1, 2, 3, 4";
        circle.className = 'breathing-circle inhale';

        setTimeout(() => {
            // Hold (2s)
            instruction.innerText = "Hold... 1, 2";

            setTimeout(() => {
                // Exhale (6s)
                instruction.innerText = "Breathe out... 1, 2, 3, 4, 5, 6";
                circle.className = 'breathing-circle exhale';

                setTimeout(() => {
                    cycles++;
                    breatheCycle();
                }, 6000);

            }, 2000);

        }, 4000);
    }

    breatheCycle();
}

// Event Listeners
navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const target = e.target.dataset.target;
        if (target) {
            navigateTo(target);
        }
    });
});

// Initialize
function init() {
    navigateTo('home');
}

// Local Aid Data
const localAidData = {
    martinique: {
        medical: [
            { name: "SAMU", phone: "+596 15", desc: "Emergency Medical Services" },
            { name: "CHUM (University Hospital)", phone: "+596 596 55 20 00", desc: "Main Hospital" }
        ],
        shelter: [
            { name: "Red Cross Martinique", phone: "+596 596 71 74 69", desc: "Emergency Shelter Info" }
        ]
    },
    guadeloupe: {
        medical: [
            { name: "SAMU", phone: "+590 15", desc: "Emergency Medical Services" }
        ]
    },
    haiti: {
        medical: [
            { name: "Ambulance / Red Cross", phone: "+509 118", desc: "Emergency" }
        ]
    },
    dominican_republic: {
        medical: [
            { name: "911 Emergency", phone: "911", desc: "National Emergency Number" },
            { name: "Tourist Police (Cestur)", phone: "+1 809-200-3500", desc: "For Tourists" }
        ],
        psych: [
            { name: "Línea de Vida", phone: "+1 809-200-1202", desc: "Mental Health Crisis Line (24/7)" },
            { name: "Línea Vivir", phone: "+1 809-779-2124", desc: "Suicide Prevention" }
        ]
    },
    jamaica: {
        medical: [
            { name: "Emergency (Police/Ambulance)", phone: "119", desc: "National Emergency Number" },
            { name: "Ambulance / Fire", phone: "110", desc: "Alternative Emergency Number" }
        ],
        psych: [
            { name: "Mental Health Crisis Line", phone: "+1 888-639-5433", desc: "Suicide Prevention (888-NEW-LIFE)" },
            { name: "U-Matter (Youth)", phone: "+1 876-838-4897", desc: "Text 'SUPPORT' (16-24 years)" }
        ]
    }
};

function findHelp() {
    const country = document.getElementById('country-select').value;
    const type = document.getElementById('type-select').value;
    const resultsArea = document.getElementById('results-area');

    if (!country || !type) {
        resultsArea.innerHTML = '<p style="color: red; text-align: center;">Please select both country and type.</p>';
        return;
    }

    let results = [];
    if (localAidData[country] && localAidData[country][type]) {
        results = localAidData[country][type];
    }

    let html = '';
    if (results.length > 0) {
        html += results.map(item => `
            <div class="card fade-in" style="border-left: 5px solid var(--primary-color);">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <a href="tel:${item.phone}" class="btn btn-accent" style="margin-top: 10px; display: inline-block; width: auto;">
                    📞 Call ${item.phone}
                </a>
            </div>
        `).join('');
    } else {
        html = `
            <div class="card fade-in">
                <p>I don't have specific numbers for this yet.</p>
                <p>Please try the standard emergency number:</p>
                <a href="tel:112" class="btn btn-danger" style="margin-top: 10px;">Call 112 / 911</a>
            </div>
        `;
    }

    resultsArea.innerHTML = html;
}

// Family Guidance Data
const familyData = {
    child_0_6: {
        title: "Child (0-6 years)",
        advice: [
            "Keep them close: Physical contact reassures them.",
            "Maintain routine: Try to keep meal and sleep times normal.",
            "Limit news exposure: Protect them from scary images.",
            "Be patient: Regression (bedwetting, thumb sucking) is normal.",
            "Explain simply: 'A big storm happened, but we are safe now.'"
        ],
        activity: {
            title: "The Turtle Game",
            desc: "Ask the child to pretend to be a turtle. When you say 'Danger', they shrink into their shell (curl up). When you say 'Safe', they slowly come out. This teaches them how to calm their body."
        }
    },
    child_7_12: {
        title: "Child (7-12 years)",
        advice: [
            "Encourage expression: Let them draw or write about what happened.",
            "Answer questions honestly but simply. Don't invent details.",
            "Give them a role: Small tasks (sorting clothes, helping with water) make them feel useful.",
            "Validate feelings: 'It's okay to be scared. I was scared too.'",
            "Watch for withdrawal: If they stop playing or talking, spend extra time with them."
        ],
        activity: {
            title: "Drawing the Safety Circle",
            desc: "Draw a big circle. Inside, draw everything that makes them feel safe (family, dog, favorite toy). Outside, draw the scary things. Remind them that the circle is strong."
        }
    },
    teen: {
        title: "Teenager (13-18 years)",
        advice: [
            "Respect their space: They might want to be alone or with friends.",
            "Involve them in decisions: Treat them as young adults.",
            "Monitor social media: Help them filter fake news and rumors.",
            "Encourage peer support: Let them help others if it's safe.",
            "Be available: 'I'm here if you want to talk, but I won't force you.'"
        ],
        activity: {
            title: "The 'Control' List",
            desc: "Make two lists together: 'Things I can control' (my reaction, helping others) and 'Things I can't control' (the weather, when power comes back). Focus energy on the first list."
        }
    },
    adult: {
        title: "Adult Family Member",
        advice: [
            "Listen without fixing: Sometimes they just need to vent.",
            "Share the load: Don't let one person carry all the burden.",
            "Take breaks: Even 5 minutes of breathing helps.",
            "Watch for burnout: Irritability and sleeplessness are warning signs.",
            "Stay connected: Keep in touch with other family/friends."
        ],
        activity: {
            title: "Gratitude Moment",
            desc: "At the end of the day, share one small thing you were grateful for (a safe place to sleep, a shared meal). It helps shift the brain from survival mode."
        }
    },
    elderly: {
        title: "Elderly / Vulnerable",
        advice: [
            "Ensure medication supply: Check if they have their pills.",
            "Explain clearly: They might be confused by the chaos.",
            "Keep familiar objects nearby: Photos or a favorite blanket.",
            "Check physical comfort: Are they too hot/cold? Hydrated?",
            "Include them: Ask for their advice or stories to make them feel valued."
        ],
        activity: {
            title: "Memory Lane",
            desc: "Ask them to tell a story about a time they overcame a difficulty in the past. Reminding them of their resilience can be very empowering."
        }
    }
};

function showFamilyGuide(profile) {
    state.familyProfile = profile;
    navigateTo('family_guide');
}

// Expose functions to window
window.navigateTo = navigateTo;
window.startBreathing = startBreathing;
window.findHelp = findHelp;
window.showFamilyGuide = showFamilyGuide;

// Start
init();
// Chat Companion Logic
let isListening = false;
let recognition;

if ('webkitSpeechRecognition' in window) {
    recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        isListening = true;
        document.getElementById('voice-btn').classList.add('listening');
        document.getElementById('voice-btn').innerHTML = '🔴';
    };

    recognition.onend = () => {
        isListening = false;
        document.getElementById('voice-btn').classList.remove('listening');
        document.getElementById('voice-btn').innerHTML = '🎤';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chat-input').value = transcript;
        sendMessage();
    };
} else {
    console.log("Web Speech API not supported");
}

function toggleVoice() {
    if (!recognition) {
        alert("Voice input is not supported in this browser. Please try Chrome.");
        return;
    }
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    addChatBubble(text, 'user');
    input.value = '';

    // Simulate AI thinking
    setTimeout(() => {
        const reply = getAIResponse(text);
        addChatBubble(reply, 'bot');
    }, 1000);
}

function addChatBubble(text, type) {
    const history = document.getElementById('chat-history');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${type}`;
    bubble.innerText = text;
    history.appendChild(bubble);
    history.scrollTop = history.scrollHeight;
}

function getAIResponse(input) {
    const lower = input.toLowerCase();
    if (lower.includes("scared") || lower.includes("panic")) return "It is completely normal to feel scared. You are safe now. Take a deep breath with me.";
    if (lower.includes("help")) return "I am here. If you need medical help, please go to the 'Local Aid' section. If you need to talk, I am listening.";
    if (lower.includes("alone")) return "You are not alone. We are here with you. Do you have any family or friends you can call?";
    if (lower.includes("thank")) return "You are welcome. I am glad I could help. Remember to drink some water.";
    return "I hear you. It sounds like you are going through a lot. Take it one moment at a time.";
}
