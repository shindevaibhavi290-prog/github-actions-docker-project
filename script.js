
"use strict";

function runApplicationCheck() {
    const result = {
        success: true,
        message: "JavaScript is working correctly!"
    };

    return result;
}

if (typeof document !== "undefined") {
    const testButton = document.getElementById("testButton");
    const testResult = document.getElementById("testResult");

    if (testButton && testResult) {
        testButton.addEventListener("click", () => {
            const result = runApplicationCheck();

            testResult.textContent = result.message;
            testResult.style.color = result.success ? "#7ce7c3" : "#ff8585";
        });
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { runApplicationCheck };
}
