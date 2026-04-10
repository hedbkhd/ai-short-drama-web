// ==================== Video Generation State ====================
const videoState = {
    currentScript: null,
    currentSceneIndex: 0,
    currentDialogueIndex: 0,
    isPlaying: false,
    isPaused: false,
    isGenerating: false,
    isMuted: false,
    volume: 1,
    duration: 0,
    currentTime: 0,
    mediaRecorder: null,
    recordedChunks: [],
    canvasStream: null,
    audioContext: null,
    speechSynthesis: window.speechSynthesis,
    sceneStatuses: []
};

// ==================== Script Selector ====================
function openScriptSelector() {
    const modal = document.getElementById('script-selector-modal');
    renderVideoScriptList();
    modal.classList.add('active');
}

function closeScriptSelector() {
    document.getElementById('script-selector-modal').classList.remove('active');
}

function renderVideoScriptList() {
    const container = document.getElementById('video-script-list');
    const scripts = state.scripts.filter(s => s.scenes.length > 0 && s.scenes.some(scene => scene.dialogues.length > 0));

    if (scripts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📜</div>
                <h3 class="empty-title">暂无可制作视频的剧本</h3>
                <p class="empty-text">请先创建包含场景和对白的剧本</p>
            </div>
        `;
        return;
    }

    container.innerHTML = scripts.map(script => {
        const genre = Genre[script.genre];
        return `
            <div class="script-list-item" onclick="selectScriptForVideo('${script.id}')">
                <div class="script-list-thumb" style="background: linear-gradient(135deg, ${genre.color}60, #252540);">
                    <span>${genre.icon}</span>
                </div>
                <div class="script-list-info">
                    <h4 class="script-list-title">${script.title}</h4>
                    <p class="script-list-meta">${genre.name} · ${script.scenes.length}场 · ${Math.floor(script.duration / 60)}分钟</p>
                </div>
            </div>
        `;
    }).join('');
}

function filterVideoScripts() {
    const searchTerm = document.getElementById('video-script-search').value.toLowerCase();
    const items = document.querySelectorAll('.script-list-item');

    items.forEach(item => {
        const title = item.querySelector('.script-list-title').textContent.toLowerCase();
        item.style.display = title.includes(searchTerm) ? 'flex' : 'none';
    });
}

function selectScriptForVideo(scriptId) {
    const script = state.scripts.find(s => s.id === scriptId);
    if (!script) return;

    videoState.currentScript = script;
    videoState.sceneStatuses = script.scenes.map(() => ({ status: 'pending', dialoguesDone: 0 }));
    closeScriptSelector();
    renderVideoPlayer();
}

function renderVideoPlayer() {
    const workspace = document.getElementById('video-workspace');
    const template = document.getElementById('video-player-template');
    const script = videoState.currentScript;

    if (!script) return;

    const content = template.content.cloneNode(true);
    workspace.innerHTML = '';
    workspace.appendChild(content);

    // Update info
    const genre = Genre[script.genre];
    document.getElementById('video-title').textContent = script.title;
    document.getElementById('video-meta').textContent = `${genre.name} · ${Math.floor(script.duration / 60)}分钟`;

    // Calculate total duration
    let totalDuration = 0;
    script.scenes.forEach(scene => {
        scene.dialogues.forEach(d => {
            totalDuration += (d.duration || 3) * 1000;
        });
    });
    videoState.duration = totalDuration;

    // Render scene list
    renderVideoSceneList();

    // Initialize canvas
    initCanvas();
}

function renderVideoSceneList() {
    const container = document.getElementById('video-scene-list');
    const script = videoState.currentScript;

    if (!script) return;

    container.innerHTML = script.scenes.map((scene, index) => {
        const status = videoState.sceneStatuses[index];
        const genre = Genre[script.genre];
        const statusClass = status.status === 'done' ? 'done' : (index === videoState.currentSceneIndex ? 'playing' : '');

        return `
            <div class="video-scene-item ${index === videoState.currentSceneIndex ? 'active' : ''}" onclick="jumpToScene(${index})">
                <div class="video-scene-thumb" style="background: linear-gradient(135deg, ${genre.color}60, #252540);">
                    <span>${genre.icon}</span>
                </div>
                <div class="video-scene-info">
                    <h4 class="video-scene-title">第${scene.number}场: ${scene.location}</h4>
                    <p class="video-scene-meta">${scene.timeOfDay} · ${scene.dialogues.length}句对白</p>
                </div>
                <div class="video-scene-status">
                    <span class="status-dot ${statusClass}"></span>
                    <span style="font-size: 12px; color: var(--text-tertiary);">${status.status === 'done' ? '已完成' : status.status === 'generating' ? '生成中' : '待生成'}</span>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== Canvas & Animation ====================
let canvas, ctx;
let animationFrame;
let currentBackgroundColor = '#1A1A2E';

function initCanvas() {
    canvas = document.getElementById('video-canvas');
    if (!canvas) return;

    ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 640;
    canvas.height = 360;

    // Draw initial frame
    drawFrame();
}

function drawFrame() {
    if (!ctx || !videoState.currentScript) return;

    const script = videoState.currentScript;
    const scene = script.scenes[videoState.currentSceneIndex];
    const genre = Genre[script.genre];

    // Clear canvas
    ctx.fillStyle = currentBackgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, genre.color + '40');
    gradient.addColorStop(1, currentBackgroundColor);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw location indicator
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(10, 10, 200, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px Inter';
    ctx.fillText(`📍 ${scene.location}`, 20, 30);

    // Draw scene number
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(canvas.width - 80, 10, 70, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`第${scene.number}场`, canvas.width - 70, 30);

    // Draw current dialogue if any
    if (scene.dialogues.length > 0) {
        const dialogue = scene.dialogues[videoState.currentDialogueIndex];
        const character = state.characters.find(c => c.id === dialogue.characterId);

        if (character) {
            // Draw character avatar
            const avatarX = canvas.width / 2;
            const avatarY = canvas.height / 2 - 20;

            // Avatar circle
            const avatarGradient = ctx.createRadialGradient(avatarX, avatarY, 0, avatarX, avatarY, 60);
            avatarGradient.addColorStop(0, genre.color);
            avatarGradient.addColorStop(1, genre.color + '00');
            ctx.fillStyle = avatarGradient;
            ctx.beginPath();
            ctx.arc(avatarX, avatarY, 60, 0, Math.PI * 2);
            ctx.fill();

            // Avatar initial
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 48px Inter';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(character.name.charAt(0), avatarX, avatarY);

            // Character name
            ctx.font = '16px Inter';
            ctx.fillText(character.name, avatarX, avatarY + 80);

            // Emotion indicator
            const emotionEmoji = getEmotionEmoji(dialogue.emotion);
            ctx.font = '20px Inter';
            ctx.fillText(emotionEmoji, avatarX, avatarY + 110);

            // Dialogue text in bubble
            ctx.textAlign = 'center';
            ctx.font = '14px Inter';
            const maxWidth = 400;
            wrapText(ctx, `"${dialogue.text}"`, avatarX, avatarY + 150, maxWidth, 20);
        }
    }

    // Draw stage direction if present
    if (scene.stageDirection) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
        ctx.fillStyle = '#A0A0B0';
        ctx.font = 'italic 14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(scene.stageDirection, canvas.width / 2, canvas.height - 20);
    }

    ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split('');
    let line = '';

    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i];
        const metrics = ctx.measureText(testLine);

        if (metrics.width > maxWidth && i > 0) {
            ctx.fillText(line, x, y);
            line = words[i];
            y += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, y);
}

function getEmotionEmoji(emotion) {
    const emojis = {
        happy: '😊', sad: '😢', angry: '😠', surprised: '😮',
        fearful: '😨', excited: '🤩', neutral: '😐',
        romantic: '💕', mysterious: '🌙', humorous: '😄'
    };
    return emojis[emotion] || '😐';
}

function updateCanvas() {
    if (!videoState.isPlaying || videoState.isPaused) return;

    drawFrame();

    animationFrame = requestAnimationFrame(updateCanvas);
}

// ==================== Playback Controls ====================
function togglePlay() {
    if (videoState.isPlaying && !videoState.isPaused) {
        pauseVideo();
    } else {
        playVideo();
    }
}

function playVideo() {
    if (!videoState.currentScript) {
        showToast('请先选择剧本');
        return;
    }

    videoState.isPlaying = true;
    videoState.isPaused = false;
    document.getElementById('play-btn').textContent = '⏸️';

    playNextDialogue();
}

function pauseVideo() {
    videoState.isPaused = true;
    videoState.isPlaying = false;
    document.getElementById('play-btn').textContent = '▶️';

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
}

function stopVideo() {
    videoState.isPlaying = false;
    videoState.isPaused = false;
    videoState.currentSceneIndex = 0;
    videoState.currentDialogueIndex = 0;
    document.getElementById('play-btn').textContent = '▶️';
    document.getElementById('progress-fill').style.width = '0%';

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    drawFrame();
    renderVideoSceneList();
}

function jumpToScene(index) {
    if (!videoState.currentScript) return;

    pauseVideo();
    videoState.currentSceneIndex = index;
    videoState.currentDialogueIndex = 0;
    drawFrame();
    renderVideoSceneList();
    updateProgress();
}

function toggleMute() {
    videoState.isMuted = !videoState.isMuted;
    document.querySelector('.video-controls').querySelectorAll('button')[3].textContent = videoState.isMuted ? '🔇' : '🔊';
}

function setVolume(value) {
    videoState.volume = parseFloat(value);
}

function updateProgress() {
    if (!videoState.currentScript) return;

    let elapsed = 0;
    for (let i = 0; i < videoState.currentSceneIndex; i++) {
        const scene = videoState.currentScript.scenes[i];
        scene.dialogues.forEach(d => {
            elapsed += (d.duration || 3) * 1000;
        });
    }

    const scene = videoState.currentScript.scenes[videoState.currentSceneIndex];
    for (let i = 0; i < videoState.currentDialogueIndex; i++) {
        elapsed += (scene.dialogues[i].duration || 3) * 1000;
    }

    const progress = (elapsed / videoState.duration) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    const currentSec = Math.floor(elapsed / 1000);
    const totalSec = Math.floor(videoState.duration / 1000);
    document.getElementById('time-display').textContent = `${formatTime(currentSec)} / ${formatTime(totalSec)}`;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

// ==================== Text-to-Speech ====================
function speakDialogue(text, character, callback) {
    if (videoState.isMuted) {
        setTimeout(callback, (text.length / 5) * 1000);
        return;
    }

    // Use Web Speech API
    const utterance = new SpeechSynthesisUtterance(text);

    // Set voice properties based on character
    const voiceStyle = character.voiceStyle || 'warm';
    switch (voiceStyle) {
        case 'deep':
            utterance.pitch = 0.8;
            utterance.rate = 0.9;
            break;
        case 'high':
            utterance.pitch = 1.2;
            utterance.rate = 1.1;
            break;
        case 'gentle':
            utterance.pitch = 1.1;
            utterance.rate = 0.85;
            break;
        case 'powerful':
            utterance.pitch = 0.9;
            utterance.rate = 1.0;
            break;
        default:
            utterance.pitch = 1.0;
            utterance.rate = 1.0;
    }

    utterance.volume = videoState.volume;

    utterance.onend = () => {
        if (callback) callback();
    };

    utterance.onerror = () => {
        // Fallback: just wait based on text length
        setTimeout(callback, (text.length / 5) * 1000);
    };

    videoState.speechSynthesis.speak(utterance);
}

function playNextDialogue() {
    if (!videoState.currentScript || videoState.isPaused) return;

    const scene = videoState.currentScript.scenes[videoState.currentSceneIndex];

    if (videoState.currentDialogueIndex >= scene.dialogues.length) {
        // Move to next scene
        videoState.currentDialogueIndex = 0;
        videoState.currentSceneIndex++;

        if (videoState.currentSceneIndex >= videoState.currentScript.scenes.length) {
            // Video complete
            stopVideo();
            showToast('视频播放完成！');
            return;
        }

        videoState.sceneStatuses[videoState.currentSceneIndex - 1].status = 'done';
        renderVideoSceneList();
        drawFrame();
        playNextDialogue();
        return;
    }

    const dialogue = scene.dialogues[videoState.currentDialogueIndex];
    const character = state.characters.find(c => c.id === dialogue.characterId);

    drawFrame();
    updateProgress();

    // Speak dialogue
    speakDialogue(dialogue.text, character || {}, () => {
        if (videoState.isPaused) return;

        videoState.currentDialogueIndex++;
        playNextDialogue();
    });
}

// ==================== Video Generation ====================
async function generateVideo() {
    if (!videoState.currentScript) {
        showToast('请先选择剧本');
        return;
    }

    const btn = document.getElementById('generate-video-btn');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> 生成中...';

    videoState.isGenerating = true;
    videoState.recordedChunks = [];

    try {
        // Create audio context for recording
        videoState.audioContext = new (window.AudioContext || window.webkitAudioContext)();

        // Create canvas stream
        const canvasStream = canvas.captureStream(30);

        // Try to capture audio from speech synthesis
        const destination = videoState.audioContext.createMediaStreamDestination();
        const source = videoState.audioContext.createBufferSource();

        // Combine canvas and audio streams
        videoState.canvasStream = new MediaStream([
            ...canvasStream.getVideoTracks(),
            ...destination.stream.getAudioTracks()
        ]);

        // Set up MediaRecorder
        const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
            ? 'video/webm;codecs=vp9'
            : 'video/webm';

        videoState.mediaRecorder = new MediaRecorder(videoState.canvasStream, {
            mimeType: mimeType,
            videoBitsPerSecond: 2500000
        });

        videoState.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                videoState.recordedChunks.push(event.data);
            }
        };

        videoState.mediaRecorder.onstop = () => {
            const blob = new Blob(videoState.recordedChunks, { type: 'video/webm' });
            const url = URL.createObjectURL(blob);

            // Show download button
            const downloadBtn = document.getElementById('download-btn');
            downloadBtn.style.display = 'inline-flex';
            downloadBtn.onclick = () => downloadVideoBlob(url);

            videoState.isGenerating = false;
            btn.disabled = false;
            btn.innerHTML = '<span>🎬</span> 生成视频';

            showToast('视频生成完成！点击下载按钮保存');
        };

        // Start recording
        videoState.mediaRecorder.start();

        // Play through all scenes with TTS
        await playAllScenesForRecording();

        // Stop recording after a delay
        setTimeout(() => {
            if (videoState.mediaRecorder.state === 'recording') {
                videoState.mediaRecorder.stop();
            }
        }, 2000);

    } catch (error) {
        console.error('Video generation error:', error);
        showToast('视频生成失败: ' + error.message);
        videoState.isGenerating = false;
        btn.disabled = false;
        btn.innerHTML = '<span>🎬</span> 生成视频';
    }
}

async function playAllScenesForRecording() {
    const script = videoState.currentScript;

    for (let sceneIdx = 0; sceneIdx < script.scenes.length; sceneIdx++) {
        const scene = script.scenes[sceneIdx];
        videoState.currentSceneIndex = sceneIdx;

        for (let dialIdx = 0; dialIdx < scene.dialogues.length; dialIdx++) {
            const dialogue = scene.dialogues[dialIdx];
            const character = state.characters.find(c => c.id === dialogue.characterId);

            videoState.currentDialogueIndex = dialIdx;
            drawFrame();
            updateProgress();

            // Speak with TTS
            await speakDialogueAsync(dialogue.text, character || {});

            // Add delay between dialogues
            await sleep(500);
        }

        videoState.sceneStatuses[sceneIdx].status = 'done';
        renderVideoSceneList();
    }
}

function speakDialogueAsync(text, character) {
    return new Promise((resolve) => {
        if (videoState.isMuted) {
            setTimeout(resolve, (text.length / 5) * 1000);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);

        const voiceStyle = character.voiceStyle || 'warm';
        switch (voiceStyle) {
            case 'deep':
                utterance.pitch = 0.8;
                utterance.rate = 0.9;
                break;
            case 'high':
                utterance.pitch = 1.2;
                utterance.rate = 1.1;
                break;
            case 'gentle':
                utterance.pitch = 1.1;
                utterance.rate = 0.85;
                break;
            case 'powerful':
                utterance.pitch = 0.9;
                utterance.rate = 1.0;
                break;
            default:
                utterance.pitch = 1.0;
                utterance.rate = 1.0;
        }

        utterance.volume = videoState.volume;

        utterance.onend = resolve;
        utterance.onerror = resolve;

        videoState.speechSynthesis.speak(utterance);
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function downloadVideoBlob(url) {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${videoState.currentScript?.title || 'short_drama'}_${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('视频下载开始');
}

function downloadVideo() {
    // This is called if video was already generated
    showToast('请先生成视频');
}

// ==================== Video Production from Script Modal ====================
function produceVideo() {
    if (videoState.selectedScriptId) {
        selectScriptForVideo(videoState.selectedScriptId);
        closeScriptModal();
        switchTab('video');
    }
}

// Helper function to set selected script from modal
videoState.selectedScriptId = null;

function openScriptModal(scriptId) {
    const script = state.scripts.find(s => s.id === scriptId);
    if (!script) return;

    videoState.selectedScriptId = scriptId;
    const modal = document.getElementById('script-modal');
    const title = document.getElementById('script-modal-title');
    const body = document.getElementById('script-modal-body');

    title.textContent = script.title;
    body.innerHTML = renderScriptDetail(script);

    modal.classList.add('active');
}
