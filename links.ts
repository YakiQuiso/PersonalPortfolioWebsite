async function copyText() {
  const textElement = document.getElementById("text");
  const messageElement = document.getElementById("message");
  if (!textElement || !messageElement) return;

  await navigator.clipboard.writeText(textElement.innerText);
  messageElement.innerText = "Copied!\nSend me a message";
}
