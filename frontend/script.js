// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function() {
    const checkBtn = document.getElementById('checkBtn');
    const urlInput = document.getElementById('urlInput');
    const resultDiv = document.getElementById('result');

    checkBtn.addEventListener('click', function() {
        const url = urlInput.value.trim();

        if (!url) {
            resultDiv.textContent = "Please enter a URL.";
            resultDiv.style.color = "#e74c3c";
            resultDiv.style.backgroundColor = "#fcecea";
            resultDiv.style.animation = "shake 0.3s";
            return;
        }

        // Suspicious keywords
        const suspiciousKeywords = ["login", "verify", "update", "bank", "secure", "account", "password", "confirm"];

        let isSuspicious = false;
        for (let keyword of suspiciousKeywords) {
            if (url.toLowerCase().includes(keyword)) {
                isSuspicious = true;
                break;
            }
        }

        if (isSuspicious || !(url.startsWith("http://") || url.startsWith("https://"))) {
            resultDiv.textContent = "⚠️ Warning: This link may be suspicious!";
            resultDiv.style.color = "#e74c3c";
            resultDiv.style.backgroundColor = "#fcecea";
            resultDiv.style.animation = "fadeIn 0.5s";
        } else {
            resultDiv.textContent = "✅ This link looks safe!";
            resultDiv.style.color = "#27ae60";
            resultDiv.style.backgroundColor = "#eafaf1";
            resultDiv.style.animation = "fadeIn 0.5s";
        }
    });
});
