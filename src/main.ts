import { connectToServer } from './socket-client'
import './styles.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

<div id="div-main">

  <h1> Websocket - Client </h1>

  <input id="jwt-token" placeholder="Json Web Token"/>
  <button id="btn-connect" >Connect</button>

  <span id="server-status">Offline</span>

  <ul id="clients-ul"></ul>

  <form id="message-form">
    <input placeholder="message" id="message-input"/>
  </form>
  
  <h3>Messages</h3>
  <ul id="messages-ul" ></ul>

</div>

`

// ! DE ESTA MANERA AUTHENTICAMOS A UN USUARIO, MANDA EL JWT AL
// ! SERVIDOR, EL SERVIDOR VALIDA EL JWT Y NOS EMITE UN VALOR(EL USER)
// ! SI NO ES VALIDO EL JWT NO LO DEJA NI CONECTARSE

// ! Referencias a input y al button 
const jwtToken = document.querySelector<HTMLInputElement>('#jwt-token')!;
const btnConnect = document.querySelector<HTMLButtonElement>('#btn-connect')!;

// ! Si se esuchcha un click en el btn ejecuta la logica
btnConnect?.addEventListener('click', () => {
  // * si no viene nada en el input, manda una alert
  if (jwtToken.value.trim().length <= 0) return alert('Enter a valid Jwt');

  // * conexion al servidor
  connectToServer(jwtToken.value.trim());
})