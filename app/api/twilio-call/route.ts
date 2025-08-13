import { NextResponse } from "next/server";
import twilio from "twilio";

const accountSid = "ACeac19c86924602b4e0a5f42242a53bb3";
const authToken = "3ef2a661a15e19b6311467b929aeaa3d";
const client = twilio(accountSid, authToken);

export async function POST(request: Request) {
  try {
    const { to, from } = await request.json();
    const call = await client.calls.create({
      url: "http://demo.twilio.com/docs/voice.xml",
      to,
      from,
    });
    return NextResponse.json({ success: true, sid: call.sid });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
