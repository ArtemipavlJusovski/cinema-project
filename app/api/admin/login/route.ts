import {NextResponse} from 'next/server';
import {ADMIN_COOKIE,issueAdmin,passwordMatches} from '@/lib/admin-auth';
export async function POST(req:Request){
 let body;try{body=await req.json()}catch{return NextResponse.json({success:false},{status:400})}
 if(!passwordMatches(body?.password))return NextResponse.json({success:false},{status:401});
 const response=NextResponse.json({success:true});
 response.cookies.set(ADMIN_COOKIE,issueAdmin(),{httpOnly:true,sameSite:'strict',secure:process.env.KINO_SECURE_COOKIE==='true',path:'/',maxAge:28800});
 return response;
}
