const chat = document.getElementById("chat");
const input = document.getElementById("input");

let history = [];

function appendMessage(text, type){
  const div = document.createElement("div");
  div.className = `message ${type}`;
  div.innerText = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

async function sendMessage(){
  const message = input.value.trim();

  if(!message) return;

  appendMessage(message, "user");
  input.value = "";

  const typing = appendMessage("AI is typing...", "bot typing");

  try{
    const response = await fetch("/api/chat", {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        message,
        history
      })
    });

    const data = await response.json();

    typing.remove();

    if(data.error){
      appendMessage(data.error, "bot");
      return;
    }

    appendMessage(data.reply, "bot");

    history.push(
      { role:"user", content:message },
      { role:"assistant", content:data.reply }
    );

  }catch(error){
    typing.remove();
    appendMessage("Server connection failed.", "bot");
  }
}

input.addEventListener("keypress", (e)=>{
  if(e.key === "Enter"){
    sendMessage();
  }
});
