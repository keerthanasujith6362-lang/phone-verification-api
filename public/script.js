async function sendOtp() {
    const phone = document.getElementById("phone").value;

    const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone })
    });

    document.getElementById("output").innerText = await res.text();
}

async function verify() {
    const phone = document.getElementById("phone").value;
    const code = document.getElementById("code").value;

    const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code })
    });

    document.getElementById("output").innerText = await res.text();
}
