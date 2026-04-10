// ==================== Data Models ====================
const Genre = {
    romance: { name: '爱情', icon: '💕', color: '#FD79A8' },
    mystery: { name: '悬疑', icon: '🔍', color: '#6C5CE7' },
    comedy: { name: '喜剧', icon: '😄', color: '#FDCB6E' },
    sciFi: { name: '科幻', icon: '🚀', color: '#00CEC9' },
    historical: { name: '古装', icon: '🏛️', color: '#E17055' },
    drama: { name: '剧情', icon: '🎭', color: '#E84393' },
    thriller: { name: '惊悚', icon: '⚡', color: '#D63031' }
};

const Mood = {
    happy: { name: '欢快', icon: '😊' },
    sad: { name: '悲伤', icon: '😢' },
    exciting: { name: '激动', icon: '🔥' },
    tense: { name: '紧张', icon: '😰' },
    romantic: { name: '浪漫', icon: '💕' },
    mysterious: { name: '神秘', icon: '🌙' },
    humorous: { name: '幽默', icon: '😄' }
};

const Status = {
    draft: { name: '草稿', class: 'draft' },
    editing: { name: '编辑中', class: 'editing' },
    completed: { name: '已完成', class: 'completed' },
    published: { name: '已发布', class: 'published' }
};

// ==================== State Management ====================
let state = {
    currentTab: 'home',
    scripts: [],
    characters: [],
    selectedGenre: null,
    selectedCharacters: [],
    currentStep: 1,
    viewMode: 'grid',
    selectedFilter: 'all',
    editingCharacterId: null,
    selectedScriptId: null,
    config: {
        genre: 'romance',
        mood: 'happy',
        duration: 180,
        prompt: ''
    }
};

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadFromStorage();
    setupEventListeners();
    renderInitialContent();
    updateStats();
}

function loadFromStorage() {
    const savedScripts = localStorage.getItem('ai_drama_scripts');
    const savedCharacters = localStorage.getItem('ai_drama_characters');

    if (savedScripts) {
        state.scripts = JSON.parse(savedScripts);
    } else {
        state.scripts = generateSampleScripts();
        saveScripts();
    }

    if (savedCharacters) {
        state.characters = JSON.parse(savedCharacters);
    } else {
        state.characters = generateSampleCharacters();
        saveCharacters();
    }
}

function saveScripts() {
    localStorage.setItem('ai_drama_scripts', JSON.stringify(state.scripts));
}

function saveCharacters() {
    localStorage.setItem('ai_drama_characters', JSON.stringify(state.characters));
}

// ==================== Sample Data ====================
function generateSampleCharacters() {
    return [
        {
            id: 'char_1',
            name: '林小雨',
            description: '22岁，电影学院学生，梦想成为演员。性格开朗，富有想象力。',
            voiceStyle: 'gentle',
            speakingStyle: 'casual',
            personality: { openness: 75, conscientiousness: 60, extraversion: 80, agreeableness: 70, neuroticism: 45 }
        },
        {
            id: 'char_2',
            name: '陈医生',
            description: '35岁，心理学专家，沉稳神秘。',
            voiceStyle: 'deep',
            speakingStyle: 'formal',
            personality: { openness: 80, conscientiousness: 85, extraversion: 40, agreeableness: 65, neuroticism: 30 }
        },
        {
            id: 'char_3',
            name: '张明',
            description: '28岁，创业者，充满激情。',
            voiceStyle: 'powerful',
            speakingStyle: 'dramatic',
            personality: { openness: 70, conscientiousness: 75, extraversion: 85, agreeableness: 60, neuroticism: 55 }
        }
    ];
}

function generateSampleScripts() {
    return [
        {
            id: 'script_1',
            title: '星光下的约定',
            genre: 'romance',
            mood: 'romantic',
            duration: 240,
            status: 'completed',
            scenes: [
                {
                    id: 'scene_1',
                    number: 1,
                    location: '海边',
                    timeOfDay: '夜晚',
                    stageDirection: '月光洒在海面上，浪花轻轻拍打岸边',
                    dialogues: [
                        { id: 'd1', characterId: 'char_1', text: '今晚的星空真美啊...', emotion: 'happy' },
                        { id: 'd2', characterId: 'char_2', text: '和你在一起的每一刻都很美。', emotion: 'happy' }
                    ]
                },
                {
                    id: 'scene_2',
                    number: 2,
                    location: '咖啡厅',
                    timeOfDay: '下午',
                    stageDirection: '阳光透过窗户洒进来',
                    dialogues: [
                        { id: 'd3', characterId: 'char_1', text: '你还记得我们的约定吗？', emotion: 'neutral' },
                        { id: 'd4', characterId: 'char_2', text: '当然记得，在星光下许下的诺言。', emotion: 'romantic' }
                    ]
                }
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: 'script_2',
            title: '消失的证据',
            genre: 'mystery',
            mood: 'mysterious',
            duration: 300,
            status: 'editing',
            scenes: [
                {
                    id: 'scene_3',
                    number: 1,
                    location: '废弃仓库',
                    timeOfDay: '午夜',
                    stageDirection: '黑暗中只有手电筒的光束',
                    dialogues: [
                        { id: 'd5', characterId: 'char_2', text: '这里发生了什么？', emotion: 'fearful' },
                        { id: 'd6', characterId: 'char_3', text: '不要靠近！有危险！', emotion: 'surprised' }
                    ]
                }
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: 'script_3',
            title: '办公室趣事',
            genre: 'comedy',
            mood: 'humorous',
            duration: 180,
            status: 'draft',
            scenes: [
                {
                    id: 'scene_4',
                    number: 1,
                    location: '办公室',
                    timeOfDay: '早晨',
                    stageDirection: '混乱的一天开始了',
                    dialogues: [
                        { id: 'd7', characterId: 'char_1', text: '我的咖啡呢？！', emotion: 'angry' },
                        { id: 'd8', characterId: 'char_3', text: '冷静，这里是办公室。', emotion: 'neutral' }
                    ]
                }
            ],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];
}

// ==================== Event Listeners ====================
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });

    // Category chips
    document.querySelectorAll('#category-chips .chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('#category-chips .chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.selectedGenre = chip.dataset.genre === 'all' ? null : chip.dataset.genre;
            renderScriptGrid();
        });
    });

    // Genre selector
    document.querySelectorAll('#genre-selector .genre-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#genre-selector .genre-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.config.genre = btn.dataset.genre;
        });
    });

    // Mood selector
    document.querySelectorAll('#mood-selector .mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#mood-selector .mood-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.config.mood = btn.dataset.mood;
        });
    });

    // Duration slider
    const durationSlider = document.getElementById('duration-slider');
    durationSlider.addEventListener('input', (e) => {
        const value = e.target.value;
        state.config.duration = parseInt(value);
        document.getElementById('duration-value').textContent = Math.floor(value / 60) + '分钟';
    });

    // Style chips (voice and speaking)
    document.querySelectorAll('.style-chips').forEach(container => {
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('style-chip')) {
                container.querySelectorAll('.style-chip').forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
            }
        });
    });

    // Personality sliders
    document.querySelectorAll('.personality-slider').forEach(slider => {
        slider.addEventListener('input', (e) => {
            e.target.nextElementSibling.textContent = e.target.value;
        });
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.selectedFilter = tab.dataset.filter;
            renderProjects();
        });
    });

    // Carousel auto-play
    setInterval(() => {
        const carouselTrack = document.getElementById('carousel-track');
        if (carouselTrack && document.querySelector('.page.active')?.id === 'home-page') {
            const dots = document.querySelectorAll('.carousel-dot');
            const currentDot = document.querySelector('.carousel-dot.active');
            const currentIndex = Array.from(dots).indexOf(currentDot);
            const nextIndex = (currentIndex + 1) % dots.length;
            goToSlide(nextIndex);
        }
    }, 5000);
}

// ==================== Tab Navigation ====================
function switchTab(tab) {
    state.currentTab = tab;

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(`${tab}-page`).classList.add('active');

    if (tab === 'create') {
        renderCharacterSelector();
    } else if (tab === 'characters') {
        renderCharactersGrid();
    } else if (tab === 'projects') {
        renderProjects();
    } else if (tab === 'profile') {
        updateStats();
    } else if (tab === 'video') {
        // Video tab is handled by video.js
    }
}

// ==================== Home Page ====================
function renderInitialContent() {
    renderCarousel();
    renderScriptGrid();
}

function renderCarousel() {
    const track = document.getElementById('carousel-track');
    const dots = document.getElementById('carousel-dots');
    const featured = state.scripts.slice(0, 3);

    track.innerHTML = featured.map((script, i) => {
        const genre = Genre[script.genre];
        return `
            <div class="carousel-slide" style="background: linear-gradient(135deg, ${genre.color}80, #1A1A2E);">
                <div class="carousel-content">
                    <span class="carousel-genre">${genre.icon} ${genre.name}</span>
                    <h3 class="carousel-title">${script.title}</h3>
                    <div class="carousel-meta">
                        <span>${Mood[script.mood].icon} ${Mood[script.mood].name}</span>
                        <span>⏱️ ${Math.floor(script.duration / 60)}:${String(script.duration % 60).padStart(2, '0')}</span>
                        <span>📺 ${script.scenes.length}场</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    dots.innerHTML = featured.map((_, i) =>
        `<span class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`
    ).join('');
}

function goToSlide(index) {
    const track = document.getElementById('carousel-track');
    const dots = document.querySelectorAll('.carousel-dot');
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

function renderScriptGrid() {
    const grid = document.getElementById('script-grid-home');
    let filtered = state.scripts;

    if (state.selectedGenre) {
        filtered = filtered.filter(s => s.genre === state.selectedGenre);
    }

    grid.innerHTML = filtered.map(script => createScriptCard(script)).join('');

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📺</div>
                <h3 class="empty-title">暂无短剧</h3>
                <p class="empty-text">开始创作你的第一个短剧吧</p>
                <button class="btn-primary" onclick="switchTab('create')">开始创作</button>
            </div>
        `;
    }
}

function createScriptCard(script) {
    const genre = Genre[script.genre];
    const status = Status[script.status];
    return `
        <div class="script-card" onclick="openScriptModal('${script.id}')">
            <div class="script-card-thumb" style="background: linear-gradient(135deg, ${genre.color}60, #252540);">
                <span style="font-size: 48px;">${genre.icon}</span>
                <span class="genre-badge">${genre.name}</span>
                <span class="duration-badge">${Math.floor(script.duration / 60)}:${String(script.duration % 60).padStart(2, '0')}</span>
            </div>
            <div class="script-card-body">
                <h4 class="script-card-title">${script.title}</h4>
                <div class="script-card-meta">
                    <span>${Mood[script.mood].icon} ${Mood[script.mood].name}</span>
                    <span>${script.scenes.length}场</span>
                </div>
                <span class="script-card-status ${status.class}">${status.name}</span>
            </div>
        </div>
    `;
}

function refreshScripts() {
    renderScriptGrid();
    showToast('已刷新');
}

// ==================== Create Page ====================
function goToStep(step) {
    if (step === 2) {
        state.config.prompt = document.getElementById('script-prompt').value;
        if (!state.config.prompt.trim()) {
            showToast('请输入剧本描述');
            return;
        }
    }

    state.currentStep = step;

    document.querySelectorAll('.step').forEach((s, i) => {
        s.classList.toggle('active', i + 1 === step);
        s.classList.toggle('completed', i + 1 < step);
    });

    document.querySelectorAll('.step-content').forEach(c => {
        c.classList.toggle('active', parseInt(c.dataset.step) === step);
    });
}

function renderCharacterSelector() {
    const container = document.getElementById('character-selector');
    container.innerHTML = state.characters.map(char => `
        <div class="character-chip ${state.selectedCharacters.includes(char.id) ? 'selected' : ''}"
             onclick="toggleCharacterSelection('${char.id}')">
            <div class="character-avatar-small">${char.name.charAt(0)}</div>
            <span>${char.name}</span>
        </div>
    `).join('');
}

function toggleCharacterSelection(charId) {
    const index = state.selectedCharacters.indexOf(charId);
    if (index > -1) {
        state.selectedCharacters.splice(index, 1);
    } else {
        state.selectedCharacters.push(charId);
    }
    renderCharacterSelector();
}

function generateScript() {
    if (state.selectedCharacters.length === 0) {
        showToast('请至少选择一个角色');
        return;
    }

    const btn = document.querySelector('.ai-btn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> 生成中...';

    // Simulate AI generation
    setTimeout(() => {
        const script = createAIScript();
        state.scripts.unshift(script);
        saveScripts();
        renderResult(script);
        goToStep(3);
        btn.disabled = false;
        btn.innerHTML = '<span class="ai-icon">✨</span> AI生成剧本';
        showToast('剧本生成成功！');
    }, 2000);
}

function createAIScript() {
    const genre = Genre[state.config.genre];
    const mood = Mood[state.config.mood];
    const duration = state.config.duration;
    const sceneCount = Math.floor(duration / 60);

    const scenes = [];
    const locations = ['咖啡厅', '海边', '公园', '办公室', '家中', '街头', '餐厅', '书店'];
    const times = ['早晨', '上午', '中午', '下午', '傍晚', '夜晚', '午夜'];

    for (let i = 1; i <= Math.min(sceneCount, 5); i++) {
        const location = locations[Math.floor(Math.random() * locations.length)];
        const time = times[Math.floor(Math.random() * times.length)];

        const dialogues = [];
        const charId = state.selectedCharacters[i % state.selectedCharacters.length];
        const char = state.characters.find(c => c.id === charId);

        if (char) {
            const templates = {
                gentle: ['这件事让我感到很温暖...', '慢慢来，不要着急。', '你的感受我理解。'],
                formal: ['我必须认真考虑这个问题。', '事态的发展令人担忧。', '我们需要谨慎行事。'],
                casual: ['这事儿挺有意思的！', '随便啦，不用太在意。', '我觉得吧，这都不叫事儿。'],
                dramatic: ['这将改变一切！', '没有回头路了！', '命运的齿轮已经开始转动！'],
                witty: ['这可真是让人哭笑不得啊！', '要不要打个赌？', '你说的这个，我竟无力反驳。']
            };

            const style = char.speakingStyle || 'casual';
            const texts = templates[style] || templates.casual;

            dialogues.push({
                id: `d_${Date.now()}_${i}`,
                characterId: charId,
                text: texts[Math.floor(Math.random() * texts.length)],
                emotion: Object.keys(Mood)[Math.floor(Math.random() * Object.keys(Mood).length)]
            });
        }

        scenes.push({
            id: `scene_${Date.now()}_${i}`,
            number: i,
            location,
            timeOfDay: time,
            stageDirection: `场景${i}的氛围营造`,
            dialogues
        });
    }

    const titles = {
        romance: ['星光下的约定', '时光里的温柔', '遇见你的那一刻'],
        mystery: ['消失的证据', '午夜脚步声', '真相的边缘'],
        comedy: ['搞笑一家人', '办公室趣事', '意外的相遇'],
        sciFi: ['星际穿越者', '数字生命', '未来的呼唤'],
        historical: ['宫廷秘事', '乱世佳人', '千古风流'],
        drama: ['人生的十字路口', '平凡的世界', '岁月的痕迹'],
        thriller: ['暗夜追踪', '致命游戏', '危机四伏']
    };

    const titleOptions = titles[state.config.genre] || ['未知的旅程'];

    return {
        id: `script_${Date.now()}`,
        title: titleOptions[Math.floor(Math.random() * titleOptions.length)],
        genre: state.config.genre,
        mood: state.config.mood,
        duration,
        status: 'editing',
        scenes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

function renderResult(script) {
    const container = document.getElementById('result-container');
    const genre = Genre[script.genre];

    let scenesHtml = script.scenes.map(scene => {
        let dialoguesHtml = scene.dialogues.map(d => {
            const char = state.characters.find(c => c.id === d.characterId);
            return `
                <div class="dialogue-item">
                    <div class="dialogue-avatar">${char ? char.name.charAt(0) : '?'}</div>
                    <div class="dialogue-content">
                        <div class="dialogue-name">${char ? char.name : '未知角色'}</div>
                        <div class="dialogue-emotion">${Mood[d.emotion]?.name || '平静'}</div>
                        <div class="dialogue-text">"${d.text}"</div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="scene-block">
                <div class="scene-header">
                    <span class="scene-number">第${scene.number}场</span>
                    <span class="scene-info">${scene.location} · ${scene.timeOfDay}</span>
                </div>
                ${scene.stageDirection ? `<div class="scene-direction">📋 ${scene.stageDirection}</div>` : ''}
                ${dialoguesHtml}
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <h2 class="result-title">
            <span style="font-size: 32px;">${genre.icon}</span>
            ${script.title}
        </h2>
        <div class="result-meta">
            <span>${genre.name}</span>
            <span>${Mood[script.mood].name}</span>
            <span>${Math.floor(script.duration / 60)}分钟</span>
            <span>${script.scenes.length}场</span>
        </div>
        ${scenesHtml}
    `;
}

function saveScript() {
    const script = state.scripts[0];
    if (script) {
        script.status = 'editing';
        script.updatedAt = new Date().toISOString();
        saveScripts();
        showToast('剧本已保存');
        state.selectedScriptId = script.id;
    }
}

// ==================== Characters Page ====================
function renderCharactersGrid() {
    const grid = document.getElementById('characters-grid');
    const searchTerm = document.getElementById('character-search').value.toLowerCase();

    let filtered = state.characters;
    if (searchTerm) {
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(searchTerm) ||
            c.description.toLowerCase().includes(searchTerm)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">👥</div>
                <h3 class="empty-title">暂无角色</h3>
                <p class="empty-text">创建你的第一个角色</p>
                <button class="btn-primary" onclick="openCharacterModal()">创建角色</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(char => {
        const trait = getPersonalityTrait(char.personality);
        return `
            <div class="character-card" onclick="openCharacterModal('${char.id}')">
                <div class="character-card-avatar">${char.name.charAt(0)}</div>
                <h4 class="character-card-name">${char.name}</h4>
                <p class="character-card-trait">${trait}</p>
                <div class="character-card-style">
                    <span>${getVoiceStyleName(char.voiceStyle)}</span>
                    <span>·</span>
                    <span>${getSpeakingStyleName(char.speakingStyle)}</span>
                </div>
            </div>
        `;
    }).join('');
}

function getPersonalityTrait(personality) {
    const traits = [];
    if (personality.openness > 70) traits.push('想象力丰富');
    if (personality.conscientiousness > 70) traits.push('做事有条理');
    if (personality.extraversion > 70) traits.push('性格外向');
    if (personality.agreeableness > 70) traits.push('善解人意');
    if (personality.neuroticism > 70) traits.push('情感细腻');
    return traits.length > 0 ? traits.join('、') : '性格平衡';
}

function getVoiceStyleName(style) {
    const names = { warm: '温暖', cold: '冷淡', deep: '深沉', high: '高亢', gentle: '柔和', powerful: '有力', mysterious: '神秘' };
    return names[style] || style;
}

function getSpeakingStyleName(style) {
    const names = { formal: '正式', casual: '随意', poetic: '诗意', witty: '俏皮', dramatic: '戏剧化', simple: '简洁' };
    return names[style] || style;
}

function searchCharacters() {
    renderCharactersGrid();
}

function openCharacterModal(charId = null) {
    state.editingCharacterId = charId;
    const modal = document.getElementById('character-modal');
    const title = document.getElementById('character-modal-title');

    if (charId) {
        const char = state.characters.find(c => c.id === charId);
        if (char) {
            title.textContent = '编辑角色';
            document.getElementById('character-name').value = char.name;
            document.getElementById('character-desc').value = char.description;
            document.getElementById('avatar-initial').textContent = char.name.charAt(0);

            // Set voice style
            document.querySelectorAll('#voice-style-chips .style-chip').forEach(c => {
                c.classList.toggle('active', c.dataset.value === char.voiceStyle);
            });

            // Set speaking style
            document.querySelectorAll('#speaking-style-chips .style-chip').forEach(c => {
                c.classList.toggle('active', c.dataset.value === char.speakingStyle);
            });

            // Set personality sliders
            Object.entries(char.personality).forEach(([key, value]) => {
                const slider = document.querySelector(`.personality-slider[data-trait="${key}"]`);
                if (slider) {
                    slider.value = value;
                    slider.nextElementSibling.textContent = value;
                }
            });
        }
    } else {
        title.textContent = '创建角色';
        document.getElementById('character-name').value = '';
        document.getElementById('character-desc').value = '';
        document.getElementById('avatar-initial').textContent = '?';
        document.querySelectorAll('.style-chip').forEach(c => c.classList.remove('active'));
        document.querySelectorAll('.personality-slider').forEach(s => {
            s.value = 50;
            s.nextElementSibling.textContent = '50';
        });
    }

    modal.classList.add('active');
}

function closeCharacterModal() {
    document.getElementById('character-modal').classList.remove('active');
    state.editingCharacterId = null;
}

function generateCharacter() {
    const prompt = document.getElementById('character-desc').value;
    if (!prompt.trim()) {
        showToast('请先输入角色描述');
        return;
    }

    const names = ['林小雨', '陈医生', '张明', '王芳', '刘洋', '李静', '周杰', '吴敏'];
    const name = names[Math.floor(Math.random() * names.length)];

    document.getElementById('character-name').value = name;
    document.getElementById('avatar-initial').textContent = name.charAt(0);
    showToast('AI已生成角色建议');
}

function saveCharacter() {
    const name = document.getElementById('character-name').value.trim();
    if (!name) {
        showToast('请输入角色姓名');
        return;
    }

    const description = document.getElementById('character-desc').value;
    const voiceStyle = document.querySelector('#voice-style-chips .style-chip.active')?.dataset.value || 'warm';
    const speakingStyle = document.querySelector('#speaking-style-chips .style-chip.active')?.dataset.value || 'casual';

    const personality = {};
    document.querySelectorAll('.personality-slider').forEach(slider => {
        personality[slider.dataset.trait] = parseInt(slider.value);
    });

    if (state.editingCharacterId) {
        const index = state.characters.findIndex(c => c.id === state.editingCharacterId);
        if (index > -1) {
            state.characters[index] = {
                ...state.characters[index],
                name,
                description,
                voiceStyle,
                speakingStyle,
                personality
            };
        }
    } else {
        state.characters.push({
            id: `char_${Date.now()}`,
            name,
            description,
            voiceStyle,
            speakingStyle,
            personality
        });
    }

    saveCharacters();
    closeCharacterModal();
    renderCharactersGrid();
    updateStats();
    showToast(state.editingCharacterId ? '角色已更新' : '角色已创建');
}

// ==================== Projects Page ====================
function renderProjects() {
    const container = document.getElementById('projects-container');

    let filtered = state.scripts;
    if (state.selectedFilter !== 'all') {
        filtered = filtered.filter(s => s.status === state.selectedFilter);
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📁</div>
                <h3 class="empty-title">暂无作品</h3>
                <p class="empty-text">开始创作你的第一个短剧</p>
                <button class="btn-primary" onclick="switchTab('create')">开始创作</button>
            </div>
        `;
        return;
    }

    if (state.viewMode === 'grid') {
        container.innerHTML = `<div class="projects-grid">${filtered.map(script => createProjectCard(script)).join('')}</div>`;
    } else {
        container.innerHTML = `<div class="projects-list">${filtered.map(script => createProjectListItem(script)).join('')}</div>`;
    }
}

function createProjectCard(script) {
    const genre = Genre[script.genre];
    return `
        <div class="script-card" onclick="openScriptModal('${script.id}')">
            <div class="script-card-thumb" style="background: linear-gradient(135deg, ${genre.color}60, #252540);">
                <span style="font-size: 48px;">${genre.icon}</span>
                <span class="duration-badge">${Math.floor(script.duration / 60)}分钟</span>
            </div>
            <div class="script-card-body">
                <h4 class="script-card-title">${script.title}</h4>
                <div class="script-card-meta">
                    <span>${genre.name}</span>
                    <span>${script.scenes.length}场</span>
                </div>
                <span class="script-card-status ${Status[script.status].class}">${Status[script.status].name}</span>
            </div>
        </div>
    `;
}

function createProjectListItem(script) {
    const genre = Genre[script.genre];
    return `
        <div class="project-card" onclick="openScriptModal('${script.id}')">
            <div class="project-thumb" style="background: linear-gradient(135deg, ${genre.color}60, #252540);">
                <span>${genre.icon}</span>
            </div>
            <div class="project-info">
                <h4 class="project-title">${script.title}</h4>
                <p class="project-meta">${genre.name} · ${script.scenes.length}场 · ${Math.floor(script.duration / 60)}分钟</p>
                <span class="project-status ${Status[script.status].class}">${Status[script.status].name}</span>
            </div>
        </div>
    `;
}

function setViewMode(mode) {
    state.viewMode = mode;
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === mode);
    });
    renderProjects();
}

// ==================== Script Modal ====================
function openScriptModal(scriptId) {
    const script = state.scripts.find(s => s.id === scriptId);
    if (!script) return;

    state.selectedScriptId = scriptId;
    const modal = document.getElementById('script-modal');
    const title = document.getElementById('script-modal-title');
    const body = document.getElementById('script-modal-body');

    title.textContent = script.title;
    body.innerHTML = renderScriptDetail(script);

    modal.classList.add('active');
}

function closeScriptModal() {
    document.getElementById('script-modal').classList.remove('active');
}

function renderScriptDetail(script) {
    const genre = Genre[script.genre];

    let scenesHtml = script.scenes.map(scene => {
        let dialoguesHtml = scene.dialogues.map(d => {
            const char = state.characters.find(c => c.id === d.characterId);
            return `
                <div class="dialogue-item">
                    <div class="dialogue-avatar">${char ? char.name.charAt(0) : '?'}</div>
                    <div class="dialogue-content">
                        <div class="dialogue-name">${char ? char.name : '未知角色'}</div>
                        <div class="dialogue-emotion">${Mood[d.emotion]?.name || '平静'}</div>
                        <div class="dialogue-text">"${d.text}"</div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="scene-block">
                <div class="scene-header">
                    <span class="scene-number">第${scene.number}场</span>
                    <span class="scene-info">${scene.location} · ${scene.timeOfDay}</span>
                </div>
                ${scene.stageDirection ? `<div class="scene-direction">📋 ${scene.stageDirection}</div>` : ''}
                ${dialoguesHtml}
            </div>
        `;
    }).join('');

    return `
        <div style="background: linear-gradient(135deg, ${genre.color}40, transparent); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <span style="padding: 4px 12px; background: ${genre.color}; border-radius: 20px; font-size: 13px;">${genre.icon} ${genre.name}</span>
                <span style="padding: 4px 12px; background: var(--bg-surface); border-radius: 20px; font-size: 13px;">${Mood[script.mood].icon} ${Mood[script.mood].name}</span>
                <span style="padding: 4px 12px; background: var(--bg-surface); border-radius: 20px; font-size: 13px;">⏱️ ${Math.floor(script.duration / 60)}分钟</span>
                <span style="padding: 4px 12px; background: var(--bg-surface); border-radius: 20px; font-size: 13px;">📺 ${script.scenes.length}场 ${script.scenes.reduce((acc, s) => acc + s.dialogues.length, 0)}句对白</span>
            </div>
        </div>
        ${scenesHtml}
    `;
}

function editSelectedScript() {
    const script = state.scripts.find(s => s.id === state.selectedScriptId);
    if (script) {
        closeScriptModal();
        // Navigate to create with script loaded
        switchTab('create');
        showToast('编辑功能开发中');
    }
}

// ==================== Profile ====================
function updateStats() {
    document.getElementById('stat-creations').textContent = state.scripts.length;
    document.getElementById('stat-completed').textContent = state.scripts.filter(s => s.status === 'completed' || s.status === 'published').length;
    document.getElementById('stat-characters').textContent = state.characters.length;
}

// ==================== Toast ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}
