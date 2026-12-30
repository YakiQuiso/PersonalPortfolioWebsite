async function copyText() {
  const text = document.getElementById("text").innerText;
  await navigator.clipboard.writeText(text);
  document.getElementById("message").innerText = "Copied!\nSend me a message";
}
