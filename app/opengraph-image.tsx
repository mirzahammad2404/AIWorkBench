import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Og() {
  return new ImageResponse(
    (<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"linear-gradient(160deg,#F2FAFA,#CDECEC)",color:"#0B3036",fontFamily:"Georgia,serif"}}>
      <div style={{fontSize:28,letterSpacing:4}}>ai workbenches.</div>
      <div style={{fontSize:84,marginTop:24}}>rough idea in,</div>
      <div style={{fontSize:84,fontStyle:"italic",color:"#0E7C8C"}}>ready prompts out</div>
      <div style={{fontSize:30,marginTop:28,fontFamily:"Arial"}}>free prompt enhancer, in your browser</div>
    </div>), size);
}
