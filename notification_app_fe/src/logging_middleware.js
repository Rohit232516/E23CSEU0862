const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDg2MkBiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4NTU5MCwiaWF0IjoxNzc4NDg0NjkwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZGYzZGM3ZGEtYmYzMS00MTljLTg5YzQtZDQ3MjM1NTcwZDVlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicm9oaXQgbiIsInN1YiI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCJ9LCJlbWFpbCI6ImUyM2NzZXUwODYyQGJlbm5ldHQuZWR1LmluIiwibmFtZSI6InJvaGl0IG4iLCJyb2xsTm8iOiJlMjNjc2V1MDg2MiIsImFjY2Vzc0NvZGUiOiJUZkR4Z3IiLCJjbGllbnRJRCI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCIsImNsaWVudFNlY3JldCI6IkNkTnlNWGVKd2pwS0hjTXEifQ.45VEf0HiumGYFH9fXlwW9aNzjdPO3Ck57m8xHlwotAk";

export async function Log(stack, level, package_, message) {
  try {
    const response = await fetch("/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      },
      body: JSON.stringify({ stack, level, package: package_, message })
    });
    return await response.json();
  } catch (err) {
    // silent fail
  }
}
