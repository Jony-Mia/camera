
let videoSRC = document.getElementById('videoSRC');

let videoInput = document.getElementById("videoInp");
let photoInput = document.getElementById('photoInp');
let capture = document.getElementById("capture");
let recordStop = document.getElementById("recordStop")

let capture2 = document.getElementById("capture2");
let recordStop2 = document.getElementById("recordStop2")

let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let recordedChunks = [];
let background = "rgb(248, 113, 89)";
let mediaRecorder, stream;
capture.hidden = false;

async function init(typeInfo) {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoSRC.srcObject = stream;
    videoSRC.play()

    if (typeInfo === "photo") {
        photoInp.style.backgroundColor = background;
        videoInp.style.backgroundColor = "";
        capture.hidden = false
        capture2.hidden = true;
        recordStop2.hidden = true;
        downLoadVideo.hidden = true;
    } else if (typeInfo === "video") {
        videoInp.style.backgroundColor = background;
        photoInp.style.backgroundColor = ""
        capture.hidden = true;
        recordStop2.hidden = false;
    }
}
function VideoInp() {
    init("video")
}
function PhotoInp() {
    init("photo")
}

capture.addEventListener("click", () => {
    capture.hidden = true;
    recordStop.hidden = false;
    recordStop.style.background = "red";
    ctx.drawImage(videoSRC, 0, 0, canvas.width, canvas.height)

    setInterval(() => {
        capture.hidden = false;
        recordStop.hidden = true;
    }, 100)
}
);

recordStop.addEventListener("click", () => {
    capture.hidden = false;
    recordStop.hidden = true;
    recordStop.style.background = "red";
}
);

canvas.onclick = () => {
    let link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = 'captureimag.png'
    link.click()
}

capture2.onclick = () => {
    capture2.style.display = "none"
    recordStop2.style.display = "block"
    mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm; codecs=vp9" })
    mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
            recordedChunks.push(e.data);
            console.log(e.data);

        }
    }
    mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" })
        const url = URL.createObjectURL(blob);
        downLoadVideo.hidden = false;
        downLoadVideo.onclick = () => {
            let link = document.createElement('a');
            link.href = url;
            link.download = `${Date.now()}.webm`
            link.click()
        }
    }
    mediaRecorder.start()
}

recordStop2.onclick = () => {
    capture2.style.display = "block"
    recordStop2.style.display = "none"
    recordStop2.style.background = "red";

    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop()
        console.log("video stoped");
    }
}

init("photo")