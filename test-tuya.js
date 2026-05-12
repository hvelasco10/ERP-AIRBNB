// test-tuya.js
import crypto from 'crypto';

// Pega tus llaves reales aquí (sin espacios al final)
const clientId = 'ye3xc8p9m5y94vdwh7rh'; 
const secret = '143987152517424a8bf2f34ed60efab5'; 
const timestamp = Date.now().toString();

const method = 'GET';
const url = '/v1.0/token?grant_type=1';
const emptyBodyHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

const stringToSign = `${method}\n${emptyBodyHash}\n\n${url}`;
const signStr = clientId + timestamp + stringToSign;

// Calcula la firma usando la librería nativa de Node.js
const sign = crypto.createHmac('sha256', secret).update(signStr).digest('hex').toUpperCase();

console.log("Enviando petición a Tuya...");

// Hacemos la petición directa a Europa
fetch(`https://openapi.tuyaeu.com${url}`, {
  method: 'GET',
  headers: {
    'client_id': clientId,
    'sign': sign,
    't': timestamp,
    'sign_method': 'HMAC-SHA256'
  }
})
.then(res => res.json())
.then(data => {
    console.log("=== RESPUESTA DE TUYA ===");
    console.log(data);
})
.catch(err => console.error(err));