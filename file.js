client.on("message", async (msg) => {
  const body = (msg.body || "").trim();

  // ✅ tus comandos existentes (ejemplo)
  if (body === "ping") {
    return msg.reply("pong");
  }
  if (body.toLowerCase() === "que") {
    return msg.reply("qué?");
  }

  // ---- Caesar Cipher helpers ----
  const caesar = (text, shift) => {
    // normaliza shift para que siempre sea 0..25
    const s = ((shift % 26) + 26) % 26;

    let out = "";
    for (const ch of text) {
      const code = ch.charCodeAt(0);

      // A-Z
      if (code >= 65 && code <= 90) {
        const moved = ((code - 65 + s) % 26) + 65;
        out += String.fromCharCode(moved);
        continue;
      }

      // a-z
      if (code >= 97 && code <= 122) {
        const moved = ((code - 97 + s) % 26) + 97;
        out += String.fromCharCode(moved);
        continue;
      }

      // otros caracteres se quedan igual
      out += ch;
    }
    return out;
  };

  // ---- Command parsing ----
  // Soporta: !cypher WORD SHIFT
  // y también: !cypher multiple words here 3
  if (body.startsWith("!cypher") || body.startsWith("!decypher")) {
    const parts = body.split(/\s+/);

    // mínimo: command, text, shift
    if (parts.length < 3) {
      return msg.reply("Uso: !cypher TEXTO SHIFT  |  !decypher TEXTO SHIFT\nEj: !cypher HELLO 3");
    }

    const command = parts[0];
    const shiftRaw = parts[parts.length - 1];      // último token
    const text = parts.slice(1, -1).join(" ");     // todo lo de en medio

    const shiftNum = Number.parseInt(shiftRaw, 10);
    if (Number.isNaN(shiftNum)) {
      return msg.reply("El SHIFT debe ser un número entero. Ej: !cypher HELLO 3");
    }

    if (!text.length) {
      return msg.reply("Falta el texto. Ej: !cypher HELLO 3");
    }

    // Encrypt: forward shift
    if (command === "!cypher") {
      const encrypted = caesar(text, shiftNum);
      return msg.reply(encrypted);
    }

    // Decrypt: backward shift
    if (command === "!decypher") {
      const decrypted = caesar(text, -shiftNum);
      return msg.reply(decrypted);
    }
  }

  // ... resto de tu lógica
});