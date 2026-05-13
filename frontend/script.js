let mediaRecorder;
let audioChunks = [];
let recordedBlob;

// FILE UPLOAD
async function uploadAudio(){

    const fileInput = document.getElementById("audioFile");

    if(fileInput.files.length === 0){
        alert("Please select an audio file");
        return;
    }

    sendAudio(fileInput.files[0]);
}


// RECORD START
document.getElementById("recordBtn").onclick = async () => {

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = event => {
        audioChunks.push(event.data);
    };

    mediaRecorder.onstop = () => {
        recordedBlob = new Blob(audioChunks, { type: "audio/wav" });

        const audioURL = URL.createObjectURL(recordedBlob);
        document.getElementById("recordedAudio").src = audioURL;

        document.getElementById("recordedAudioContainer").style.display = "block";
    };

    mediaRecorder.start();

    document.getElementById("recordBtn").disabled = true;
    document.getElementById("stopBtn").disabled = false;
    document.getElementById("recordingStatus").style.display = "block";
};


// RECORD STOP
document.getElementById("stopBtn").onclick = () => {

    mediaRecorder.stop();

    document.getElementById("recordBtn").disabled = false;
    document.getElementById("stopBtn").disabled = true;
    document.getElementById("recordingStatus").style.display = "none";
};


// UPLOAD RECORDED AUDIO
async function uploadRecording(){
    sendAudio(recordedBlob);
}


// COMMON SEND FUNCTION
async function sendAudio(audio){

    const formData = new FormData();
    formData.append("audio", audio, "audio.wav");

    document.getElementById("result").innerText = "Processing audio...";
    document.getElementById("language").innerText = "...";

    try{
        const response = await fetch("http://127.0.0.1:5000/transcribe",{
            method:"POST",
            body: formData
        });

        const data = await response.json();

        console.log(data); // DEBUG

        document.getElementById("language").innerText = data.language_detected || "N/A";
        document.getElementById("result").innerText = data.transcription || "No result";

    }catch(error){
        console.error(error);
        document.getElementById("result").innerText = "Error connecting to backend";
    }
}