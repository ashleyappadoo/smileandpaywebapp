export async function POST(){
 const key=process.env.SNP_EPAY_API_KEY;
 const endpoint=process.env.SNP_EPAY_ENDPOINT||"https://extranet-api.smileandpay.com/public/api/v1/web-payment/init";
 if(!key)return Response.json({error:"Configuration API manquante"},{status:503});
 try{
 const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","X-API-Key":key},body:JSON.stringify({amount:100,description:"DEMO ECOMMERCE EMBEDDED"}),cache:"no-store"});
 const d=await r.json();
 if(!r.ok||typeof d.paymentUrl!=="string")throw new Error("Payment init failed");
 const url=new URL(d.paymentUrl);if(url.protocol!=="https:"||url.username||url.password)throw new Error("Invalid payment URL");
 return Response.json({paymentUrl:url.href},{headers:{"Cache-Control":"no-store"}});
 }catch(e){console.error("Embedded init",e.message);return Response.json({error:"Impossible d'ouvrir le paiement"},{status:502});}
}