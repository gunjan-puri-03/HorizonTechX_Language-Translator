async function translateText(){

    const text=document.getElementById("inputText").value;

    const source=document.getElementById("source").value;

    const target=document.getElementById("target").value;

    if(text===""){

        alert("Please enter some text");

        return;

    }

    const response=await fetch("/translate",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            text:text,

            source:source,

            target:target

        })

    });

    const data=await response.json();

    document.getElementById("outputText").value=data.translated_text;

}

document.getElementById("swapBtn").onclick=function(){

    let source=document.getElementById("source");

    let target=document.getElementById("target");

    let temp=source.value;

    source.value=target.value;

    target.value=temp;

}

function copyText(){

    let output=document.getElementById("outputText");

    output.select();

    document.execCommand("copy");

    alert("Copied Successfully!");

}

function speakText() {

    const text = document.getElementById("outputText").value;

    if (!text) {
        alert("Nothing to speak!");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

}