async function sendRequest(method, url, body) {
  const start = performance.now();

  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };

  if (method === "POST") {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);
  const time = Math.round(performance.now() - start);
  const data = await response.json();

  return {
    status: response.status,
    time,
    data
  };
}
