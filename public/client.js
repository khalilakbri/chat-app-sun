const socket = io()

const form = document.getElementById("chatForm")
const input = document.getElementById("input")
const chatList = document.getElementById("chatList")

const username = prompt("Enter your name")
socket.emit("set username",username)

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const message = input.value
    socket.emit("chat message",message)
    input.value=""
})

socket.on("chat message",(data)=>{
    // 1. Safely extract data to prevent "[object Object]" errors
    const username = (typeof data === 'object') ? (data.username || 'User') : 'User';
    const message = (typeof data === 'object') ? (data.message || JSON.stringify(data)) : data;

    // 2. Create the list item
    const li = document.createElement("li");

    // 3. Apply modern Tailwind styling (Change 'justify-start' to 'justify-end' if this is the current user's message)
    li.className = "flex justify-start mb-4 animate-fade-in";

    // 4. Build the beautiful chat bubble using innerHTML
    li.innerHTML = `
        <div class="max-w-[75%] bg-white border border-gray-100 rounded-2xl rounded-tl-none shadow-sm px-4 py-3 transition-all hover:shadow-md">
            <p class="text-xs font-bold text-indigo-600 mb-1">${username}</p>
            <p class="text-sm text-gray-800 leading-relaxed break-words">${message}</p>
            <p class="text-[10px] text-gray-400 text-right mt-1.5">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p are>
        </div>
    `;

    // 5. Append and auto-scroll to the bottom
    chatList.appendChild(li);
    chatList.scrollTop = chatList.scrollHeight;
})