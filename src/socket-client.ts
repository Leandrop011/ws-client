
import {Manager, Socket} from 'socket.io-client'
import type { Message } from './interfaces/message.interface';

// * socket
let socket: Socket;

// ! FUNCION QUE SE EJECUTAR AL INICIAR LA APLICACION
export const connectToServer = (token: string) => {
    // * MANAGER QUE TIENE NUESTRA CONEXION AL SERVIDOR DE WEBSOCKETS
    // * (AUN NO CONECTADO A NINGUN CANAL)
    const manager = new Manager('localhost:3000/socket.io/socket.io.js', {
        extraHeaders: { // ? mandarle el jwtoken al servidor para su validacion
            authentication: token
        }
    });

    // * REALIZAMOS LA ALEIMINACION DE LOS ANTIGUOS LISTNNERS 
    // * ANTES DE CREAR UN NUEVO SOCKET(PQ PUEDE CONSERVAR 
    // * ALGUNAS PROPIEDADES ANITGUAS NO DESEADAS)
    // * (EL SOCKET YA LO ELIMINA EL SERVIDOR)
    socket?.removeAllListeners();

    // * CONEXION AL NAMESPACE O CANAL ROOT Y GENERACION DEL SOCKET
    // * Socket -> telefono de nuestra conexion
    socket = manager.socket('/');

    // * metodo que segun un socket ejecutara logica
    addListeners();
}

// ! YA NO SE MANDA COMO ARGUMENTO AL SOCKET PQ SI SE LO HACE, PUEDE
// ! QUE EL SCOPE CONSERVE ESE ANTIGUO SOCKET DESABILITADO Y LA APP NO FUNCIONES
// ! ENTONCES USAMOS EL SOCKET QUE ESTA DEFINIDO POR FUERA Y SE LO ASIGNA UNO NUEVO
// ! CADA QUE EXISTE UNA NUEVA CONEXION ENTONCES DESPUES DE LA ASIGNACIOPN VIENE ESTE METODO
// ! Y AHI SI TIENE EL NUEVO SOCKET VALIDO(NUEVO SOCKET EN EL SCOPE)
const addListeners = () => {

    // * obtener el label con ese id( estado del servidor )
    const serverStatusLabel = document.querySelector('#server-status')!;
    
    // * obtener el label con ese id( lista de conectados por id )
    const clientsUl = document.querySelector('#clients-ul')!;

    // * form
    const messageForm = document.querySelector<HTMLFormElement>('#message-form')!;
    // * input
    const messageInput = document.querySelector<HTMLInputElement>('#message-input')!;

    // * ul de messages
    const messagesUl = document.querySelector<HTMLUListElement>('#messages-ul')!;

    // * metodo que escucha lo que sucede en el servidor (on)
    // * gracias al socket se puede saber que nos emite el servidor
    // * SI ESTA EN CONNECT EJECUTA LA LOGICA
    socket.on('connect', () => {
        serverStatusLabel.innerHTML = 'Connected'
    });
    
    // * metodo del socket que cambiara un label
    // * cuando la conxion al server sea desconectada
    // * SI ESTA EN DISCONNECT EJECUTA LA LOGICA
    socket.on('disconnect', () => {
        serverStatusLabel.innerHTML = 'Disconnected'
    });

    // * ESCUCHAR DEL SERVIDOR LO QUE NOS EMITE EN 'CLIENTS UPDATED'
    socket.on('clients-updated', (clients: string[]) => {
        // * iterar cada conexion o id de cliente conectado
        let clientsHtml = '';
        clients.forEach((clientId) => {
            clientsHtml = clientsHtml + `<li>${clientId}</li>`
        });

        // * agregar todos los ids al listado
        clientsUl.innerHTML = clientsHtml
    });

    // * EVENTO QUE ESTARA ESCUCHANDO AL FORM ELEMNT Y SI SE DA A ENVIAR 
    // * EJECCUTA LOGICA
    messageForm.addEventListener('submit', (event) => {
        // ? evita que se recargue la pagina al enviar
        event.preventDefault();
        
        // ? si no hay nada sale del metodo
        if (messageInput.value.trim().length <= 0) return;

        // ? emicion hacia el servidor del mensaje que escribe el client
        socket.emit('message-from-client', {
            'message': messageInput.value
        });

        // ? limpiar el input
        messageInput.value = ''
    })

    // * ESCUCHAMOS DESDE NUESTRO SERVIDOR EL EVENT 'message-from-server'
    // * flujo
    // * - envio
    // * - recive
    // * - emite
    // * - esuchcamos
    // * - mostramos
    socket.on('message-from-server', (payload: Message) => {
        // ? recivimos el newMessaje
        const newMessageLi = `<li>Usuario: ${payload.fullName}, mensaje: ${payload.message}</li>`;
        
        // ? creamos un li 
        const li = document.createElement('li');
        // ? concatenamos al li el new message 
        li.innerHTML = newMessageLi;

        // ? agregamos al listado el nuevo item
        // ? usamos append pq es la forma de conservar los anteriores y sumar
        // ? el nuevo, pero es necesario pasar un li no un string(no realiza la conversion)
        messagesUl.append(li);
    })

}
