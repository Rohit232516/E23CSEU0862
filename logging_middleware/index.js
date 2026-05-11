const BASE_URL = "http://4.224.186.213/evaluation-service/logs";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MDg2MkBiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MDY5NywiaWF0IjoxNzc4NDc5Nzk3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMmU3ZWU4MTAtNmU4ZS00ZTIxLWIwYzctMjc0ZWExM2JlYmMzIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicm9oaXQgbiIsInN1YiI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCJ9LCJlbWFpbCI6ImUyM2NzZXUwODYyQGJlbm5ldHQuZWR1LmluIiwibmFtZSI6InJvaGl0IG4iLCJyb2xsTm8iOiJlMjNjc2V1MDg2MiIsImFjY2Vzc0NvZGUiOiJUZkR4Z3IiLCJjbGllbnRJRCI6IjRhMmYxNjhjLWE5MzMtNDg4My04NzNiLTc2MmQ2MWVkMjA4OCIsImNsaWVudFNlY3JldCI6IkNkTnlNWGVKd2pwS0hjTXEifQ.GO_OTK-0olZZeTBJ8QwVsyuBS6qo3DUVnRu64oeIA4Q";

async function Log(stack, level, package_, message) {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      },
      body: JSON.stringify({ stack, level, package: package_, message })
    });
    const data = await response.json();
    return data;
  } catch (error) {
  }
}

module.exports = { Log };