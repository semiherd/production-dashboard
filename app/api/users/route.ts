import { NextResponse } from "next/server";
const users = [
  { id:"1", name:"Alice Operator", email:"alice@local", role:"operator" },
  { id:"2", name:"Evan Engineer", email:"eng-evan@local", role:"engineer" },
  { id:"3", name:"Mia Manager", email:"manager-mia@local", role:"manager" },
  { id:"4", name:"Ada Admin", email:"admin@local", role:"admin" }
];
export async function GET() { return NextResponse.json(users); }
