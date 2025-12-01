import { NextResponse } from "next/server";

export async function GET() {
    try {
        const resp = await NextResponse.json(
            {
                message:"Logout Successfull"
            }
        )
        resp.cookies.set("token","",{httpOnly:true,expires:new Date(0)});

        return resp;
    } catch (error:any) {
        return NextResponse.json({error:error.message})
    }
}