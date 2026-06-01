const key = 'AQ.Ab8RN6LXavelfZz0-qnpuEdVOE-XV8m0iuUrAcn9_4rr4Lx_WQ';
fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${key}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    contents: [{ parts: [{ text: 'Hello, respond with: Key is working!' }] }]
  })
})
.then(async res => {
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Data:', JSON.stringify(data, null, 2));
})
.catch(console.error);
