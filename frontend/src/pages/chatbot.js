import React,
{
  useState
}
from "react";

export default function Chatbot(){

  const [msg,setMsg] =
    useState("");

  const [chat,setChat] =
    useState([]);

  const send = ()=>{

    setChat([
      ...chat,
      {
        user:msg,
        bot:
        "Consult a doctor for accurate diagnosis."
      }
    ]);

    setMsg("");

  };

  return(

    <div
      style={{
        padding:"20px"
      }}
    >

      <h1>
        🤖 Medical Chatbot
      </h1>

      <input
        value={msg}
        onChange={(e)=>
          setMsg(
            e.target.value
          )
        }
      />

      <button
        onClick={send}
      >
        Send
      </button>

      {chat.map((c,i)=>(

        <div key={i}>

          <p>
            <b>You:</b>
            {c.user}
          </p>

          <p>
            <b>Bot:</b>
            {c.bot}
          </p>

        </div>

      ))}

    </div>

  );

}