// lib/mpesa.ts
import axios from "axios";

const shortcode = process.env.MPESA_SHORTCODE!;
const consumerKey = process.env.MPESA_CONSUMER_KEY!;
const secret = process.env.MPESA_SECRET!;
const initiatorName = process.env.MPESA_INITIATOR!;
const securityCredential = process.env.MPESA_SECURITY_CREDENTIAL!;
const baseUrl = "https://api.safaricom.co.ke";

export async function getMpesaToken() {
  const auth = Buffer.from(`${consumerKey}:${secret}`).toString("base64");

  const res = await axios.get(
    `${baseUrl}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } }
  );

  return res.data.access_token;
}

export async function sendB2C(phone: string, amount: number) {
  const token = await getMpesaToken();

  const res = await axios.post(
    `${baseUrl}/mpesa/b2c/v1/paymentrequest`,
    {
      InitiatorName: initiatorName,
      SecurityCredential: securityCredential,
      CommandID: "BusinessPayment",
      Amount: amount,
      PartyA: shortcode,
      PartyB: phone,
      Remarks: "Salary",
      QueueTimeOutURL: process.env.TIMEOUT_URL,
      ResultURL: process.env.RESULT_URL,
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.data;
}
