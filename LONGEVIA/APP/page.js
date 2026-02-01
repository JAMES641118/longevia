export default function Home() {
  return (
    <main style={{
      fontFamily:"Arial",
      textAlign:"center",
      padding:"120px 20px"
    }}>

      <h1 style={{fontSize:"48px", fontWeight:"bold"}}>
        LONGEVIA™ Medical Program
      </h1>

      <p style={{marginTop:"20px", fontSize:"20px"}}>
        Precision Diagnostics • Regenerative Medicine • Medical Travel
      </p>

      <p style={{marginTop:"10px", color:"#666"}}>
        AI精準檢測 × 再生醫療 × 國際醫療旅遊
      </p>

      <a href="mailto:jameschen1118@gmail.com">
        <button style={{
          marginTop:"40px",
          padding:"14px 28px",
          background:"#2563eb",
          color:"white",
          borderRadius:"10px",
          border:"none"
        }}>
          Contact Us
        </button>
      </a>

    </main>
  );
}
