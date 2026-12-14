const handleError = (message) => {
  const errorElement = globalThis.document?.getElementById('errorMessage');

  if (errorElement) {
    errorElement.textContent = message;
  }
};

const sendPost = async (url, data, handler) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (result.redirect && globalThis.window) {
    globalThis.window.location = result.redirect;
  }

  if (result.error) {
    handleError(result.error);
  }

  if (handler) {
    handler(result);
  }
};

const hideError = () => {
};

module.exports = {
  handleError,
  sendPost,
  hideError,
};