const videoElement = document.getElementById('videoCanvas');
const startButton = document.getElementById('startRecord');
const stopButton = document.getElementById('stopRecord');
const downloadLink = document.getElementById('downloadLink');

let mediaRecorder;
let recordedChunks = [];
let currentStream;

async function initCamera() {
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        videoElement.srcObject = currentStream;
        await videoElement.play();
    } catch (err) {
        console.error('Camera initialization failed:', err);
        alert('Unable to access camera and microphone. Please allow permission.');
    }
}

function startRecording() {
    if (!currentStream) return;

    recordedChunks = [];
    const options = { mimeType: 'video/webm; codecs=vp9' };

    try {
        mediaRecorder = new MediaRecorder(currentStream, options);
    } catch (err) {
        console.warn('WebM codec unsupported, falling back to default recorder:', err);
        mediaRecorder = new MediaRecorder(currentStream);
    }

    mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };

    mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        
        downloadLink.href = url;
        downloadLink.download = `recording-${Date.now()}.webm`;
        downloadLink.hidden = false;
        stopButton.disabled = true;
        startButton.disabled = false;
    };

    mediaRecorder.start();
    startButton.disabled = true;
    stopButton.disabled = false;
    downloadLink.hidden = true;
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
    }
}

startButton.addEventListener('click', startRecording);
stopButton.addEventListener('click', stopRecording);

initCamera();




































/**
 * const videoElement = document.getElementById('videoCanvas');
const startButton = document.getElementById('startRecord');
const stopButton = document.getElementById('stopRecord');
const captureButton = document.getElementById('capturePhoto');
const downloadLink = document.getElementById('downloadLink');
const photoDownloadLink = document.getElementById('photoDownloadLink');
const photoPreview = document.getElementById('photoPreview');

let mediaRecorder;
let recordedChunks = [];
let currentStream;
let lastPhotoUrl;

async function initCamera() {
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        videoElement.srcObject = currentStream;
        await videoElement.play();
    } catch (err) {
        console.error('Camera initialization failed:', err);
        alert('Unable to access camera and microphone. Please allow permission.');
    }
}

function startRecording() {
    if (!currentStream) return;

    recordedChunks = [];
    const options = { mimeType: 'video/webm; codecs=vp9' };

    try {
        mediaRecorder = new MediaRecorder(currentStream, options);
    } catch (err) {
        console.warn('WebM codec unsupported, falling back to default recorder:', err);
        mediaRecorder = new MediaRecorder(currentStream);
    }

    mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };

    mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);

        downloadLink.href = url;
        downloadLink.download = `recording-${Date.now()}.webm`;
        downloadLink.hidden = false;
        stopButton.disabled = true;
        startButton.disabled = false;
    };

    mediaRecorder.start();
    startButton.disabled = true;
    stopButton.disabled = false;
    downloadLink.hidden = true;
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
    }
}

function capturePhoto() {
    if (!videoElement.videoWidth || !videoElement.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    const context = canvas.getContext('2d');
    context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
        if (!blob) return;

        if (lastPhotoUrl) {
            URL.revokeObjectURL(lastPhotoUrl);
        }

        lastPhotoUrl = URL.createObjectURL(blob);
        photoDownloadLink.href = lastPhotoUrl;
        photoDownloadLink.download = `photo-${Date.now()}.png`;
        photoDownloadLink.hidden = false;
        photoPreview.src = lastPhotoUrl;
        photoPreview.hidden = false;
    }, 'image/png');
}

startButton.addEventListener('click', startRecording);
stopButton.addEventListener('click', stopRecording);
captureButton.addEventListener('click', capturePhoto);

initCamera();
 */