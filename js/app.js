const methodSelect = document.getElementById("methodSelect");
const endpointInput = document.getElementById("endpointInput");
const requestBody = document.getElementById("requestBody");

const sendBtn = document.getElementById("sendBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

const statusCodeEl = document.getElementById("statusCode");
const responseTimeEl = document.getElementById("responseTime");
const responseOutput = document.getElementById("responseOutput");

toggleBody(methodSelect.value);

methodSelect.addEventListener("change", () => {
  toggleBody(methodSelect.value);
});

document.querySelectorAll(".samples button").forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.type === "POST") {
      methodSelect.value = "POST";
      toggleBody("POST");
      endpointInput.value = "https://jsonplaceholder.typicode.com/posts";
      requestBody.value = `{
  "title": "Sample post",
  "body": "Learning REST APIs",
  "userId": 1
}`;
    } else {
      methodSelect.value = "GET";
      toggleBody("GET");
      endpointInput.value = btn.dataset.url;
    }
  };
});

sendBtn.onclick = async () => {
  try {
    updateGuide([
      `Selected ${methodSelect.value} request`,
      "Sending request to server..."
    ]);

    const body = methodSelect.value === "POST"
      ? JSON.parse(requestBody.value)
      : null;

    const result = await sendRequest(
      methodSelect.value,
      endpointInput.value,
      body
    );

    statusCodeEl.textContent = result.status;
    responseTimeEl.textContent = result.time;
    responseOutput.textContent = JSON.stringify(result.data, null, 2);

    colorStatus(statusCodeEl, result.status);

    updateGuide([
      `Request sent using ${methodSelect.value}`,
      `Server responded with status ${result.status}`,
      "Response displayed below"
    ]);

  } catch {
    responseOutput.textContent = "Error: Invalid JSON or request failed.";
  }
};

copyBtn.onclick = () => {
  navigator.clipboard.writeText(responseOutput.textContent);
};

clearBtn.onclick = () => {
  responseOutput.textContent = "Response will appear here";
  statusCodeEl.textContent = "–";
  responseTimeEl.textContent = "–";
  guide.innerHTML = "";
};
