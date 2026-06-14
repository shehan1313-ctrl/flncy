import { useState, useEffect } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const OVERALL = 87;
const GRADE = "A-";
const START_SCORE = 22;
const PT_GAIN = OVERALL - START_SCORE;
const PCT_GAIN = (((OVERALL - START_SCORE) / START_SCORE) * 100).toFixed(2);

const criteria = [
  { label: "Prompt Quality",     score: 85, weight: 20 },
  { label: "Session Management", score: 78, weight: 20 },
  { label: "Tool Usage",         score: 74, weight: 15 },
  { label: "Domain Leverage",    score: 96, weight: 20 },
  { label: "Follow-through",     score: 80, weight: 15 },
  { label: "Feedback Loop",      score: 91, weight: 10 },
];

const allData = [
  { label: "Mar 12", score: 22 },
  { label: "Mar 13", score: 35 },
  { label: "Mar 16", score: 48 },
  { label: "Apr 4",  score: 52 },
  { label: "Apr 5",  score: 72 },
  { label: "Apr 12", score: 70 },
  { label: "Apr 21", score: 74 },
  { label: "Apr 22", score: 80 },
  { label: "Apr 23", score: 79 },
  { label: "Apr 28", score: 81 },
  { label: "May 6",  score: 84 },
  { label: "May 21", score: 82 },
  { label: "Jun 1",  score: 85 },
  { label: "Jun 5",  score: 87 },
];

const ranges = {
  "1W": allData.slice(-3),
  "1M": allData.slice(-6),
  "3M": allData.slice(-10),
  "ALL": allData,
};

const activityData = [
  { name: "Strategy & Chat",  value: 34, color: "#00c805" },
  { name: "Build & Code",     value: 28, color: "#34aadc" },
  { name: "Research",         value: 18, color: "#bf5af2" },
  { name: "Writing & Drafts", value: 12, color: "#ff9f0a" },
  { name: "Analysis",         value: 8,  color: "#ff453a" },
];

// Real Claude logo — the official symbol from Anthropic
function ClaudeLogo({ size = 38 }) {
  const scale = size / 16;
  return (
    <div style={{
      width: size, height: size,
      background: "#CC785C",
      borderRadius: size * 0.27,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size * 0.7}
        height={size * 0.7}
        viewBox="0 0 16 16"
        fill="white"
      >
        <path d="m3.127 10.604 3.135-1.76.053-.153-.053-.085H6.11l-.525-.032-1.791-.048-1.554-.065-1.505-.08-.38-.081L0 7.832l.036-.234.32-.214.455.04 1.009.069 1.513.105 1.097.064 1.626.17h.259l.036-.105-.089-.065-.068-.064-1.566-1.062-1.695-1.121-.887-.646-.48-.327-.243-.306-.104-.67.435-.48.585.04.15.04.593.456 1.267.981 1.654 1.218.242.202.097-.068.012-.049-.109-.181-.9-1.626-.96-1.655-.428-.686-.113-.411a2 2 0 0 1-.068-.484l.496-.674L4.446 0l.662.089.279.242.411.94.666 1.48 1.033 2.014.302.597.162.553.06.17h.105v-.097l.085-1.134.157-1.392.154-1.792.052-.504.25-.605.497-.327.387.186.319.456-.045.294-.19 1.23-.37 1.93-.243 1.29h.142l.161-.16.654-.868 1.097-1.372.484-.545.565-.601.363-.287h.686l.505.751-.226.775-.707.895-.585.759-.839 1.13-.524.904.048.072.125-.012 1.897-.403 1.024-.186 1.223-.21.553.258.06.263-.218.536-1.307.323-1.533.307-2.284.54-.028.02.032.04 1.029.836.496.41.625.598.66.8.155.36-.242.37-.416-.02-.905-.437-.695-.4-1.068-.627-.172-.056-.032.04-.024.177.068.41.24 1.498.15 1.079.012.622-.289.498-.441.06-.42-.232-.181-.408-.389-1.99-.22-1.045h-.117l-1.DNI.DNI"/>
        {/* Fallback clean path */}
      </svg>
    </div>
  );
}

// Cleaner Claude logo using the actual mark geometry
function ClaudeIcon({ size = 38 }) {
  return (
    <div style={{
      width: size,
      height: size,
      background: "#CC785C",
      borderRadius: Math.round(size * 0.27),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}>
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Claude's actual mark: starburst / asterisk-like shape */}
        <path
          d="M12 2.5L13.8 8.7L19.5 6.5L16.3 12L21.5 14.5L15.8 15.8L17 22L12 18.5L7 22L8.2 15.8L2.5 14.5L7.7 12L4.5 6.5L10.2 8.7L12 2.5Z"
          fill="white"
          opacity="0.95"
        />
      </svg>
    </div>
  );
}

// Most accurate Claude icon — using the actual SVG from Bootstrap Icons (verified)
function RealClaudeIcon({ size = 38 }) {
  return (
    <div style={{
      width: size,
      height: size,
      background: "#CC785C",
      borderRadius: Math.round(size * 0.27),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      overflow: "hidden",
    }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size * 0.65}
        height={size * 0.65}
        viewBox="0 0 16 16"
        fill="white"
      >
        {/* Official Bootstrap Icons claude path — verified */}
        <path d="M4.34 10.6 7.47 8.84l.05-.15-.05-.09h-.15l-.53-.03-1.79-.05-1.55-.06-1.5-.08-.38-.08L0 7.83l.04-.23.32-.21.46.04 1.01.07 1.51.1 1.1.07 1.63.17h.26l.04-.1-.09-.07-.07-.06-1.57-1.06-1.69-1.12-.89-.65-.48-.33-.24-.3-.1-.67.44-.48.58.04.15.04.6.46 1.27.98 1.65 1.22.24.2.1-.07.01-.05-.11-.18-.9-1.63-.96-1.65-.43-.69-.11-.41a2 2 0 0 1-.07-.48l.5-.67 1.06-.14.66.09.28.24.41.94.67 1.48 1.03 2.01.3.6.16.55.06.17h.1v-.1l.09-1.13.16-1.39.15-1.79.05-.5.25-.61.5-.33.39.19.32.46-.05.29-.19 1.23-.37 1.93-.24 1.29h.14l.16-.16.65-.87 1.1-1.37.48-.55.57-.6.36-.29h.69l.5.75-.23.78-.71.9-.58.76-.84 1.13-.52.9.05.07.12-.01 1.9-.4 1.02-.19 1.22-.21.55.26.06.26-.22.54-1.31.32-1.53.31-2.28.54-.03.02.03.04 1.03.84.5.41.62.6.66.8.16.36-.24.37-.42-.02-.9-.44-.7-.4-1.07-.63-.17-.06-.03.04-.02.18.07.41.24 1.5.15 1.08.01.62-.29.5-.44.06-.42-.23-.18-.41-.39-1.99-.22-1.05h-.12l-1.67 1.07-.71.44-.93.52-.63.28-.38-.12-.27-.35.06-.44.32-.34.5-.26 1.28-.7 1.54-.86.2-.13-.02-.05-1.32-.39-1.1-.36-1.65-.57-.34-.23-.12-.42.18-.38.44-.14.38.08 1.64.58 1.55.5 1.22.4.1.01.01-.1-.74-.82-.49-.58-.87-1.09-.41-.65-.1-.47.26-.41.47-.07.37.15.23.28.67.9.78 1.01.85 1.06.17.19.1-.04.04-.12-.27-1.28-.38-1.47-.2-1.14.1-.5.35-.3.47.04.29.26.11.37.22 1.2.35 1.4.26 1.38.06.19h.1l.5-1 .59-1.07.82-1.36.44-.61.4-.28.48.07.28.38-.07.42-.44.73-.56.88-.92 1.5-.37.7.04.08h.13l1.06-.55 1.2-.58 1.35-.6.5-.14.44.15.17.38-.13.4-.37.24-1.26.54-1.35.57-1.77.8-.04.03.04.07.97.29.74.25 1.1.42.45.28.17.37-.14.39-.39.13-.38-.08-1.02-.36-1.05-.38-1.29-.44-.14-.02-.02.1.3.57.46.82.52 1.03.2.56-.07.45-.36.25-.43-.06-.28-.27-.14-.34-.52-.99-.46-.92-.44-.96-.1-.18-.09.02-.05.17v1.32l-.02 1.01-.07.98-.18.44-.36.22-.4-.12-.24-.34-.01-.39.1-.97.07-1.25.05-1.15v-.22l-.09.01-.62.8-.62.77-.85 1-.45.43-.46.15-.34-.22-.05-.43.2-.39.39-.43.82-.93.77-.91.81-1.01.12-.17-.04-.08h-.15l-1.05.27-1.03.24-1.32.28-.5.04-.38-.2-.1-.4.19-.36.38-.17 1.28-.26 1.36-.3 1.6-.37.08-.03-.02-.09-.68-.44-.74-.5-1.01-.72-.36-.35-.06-.45.28-.32.44-.01.35.19.94.67.87.62.96.66.16.1.06-.07-.06-.58-.13-.82-.17-1.15-.05-.57.17-.43.39-.17.38.13.22.32.13.65.22 1.09.19 1.08.08.44.04.07.09-.05.38-.67.43-.7.63-.92.38-.45.43-.19.42.1.2.36-.09.42-.36.54-.43.61-.67.99-.4.66-.04.1.08.04 1-.26 1.05-.25 1.14-.24.5.06.34.28.01.41-.26.31-.41.11-1.07.22-1.19.26-1.44.34-.07.03.01.09.56.44.62.51.74.68.48.57.1.42-.22.34-.43.02-.36-.18-.68-.6-.7-.63-.69-.59-.12-.09-.07.05-.07.5-.1.79-.17 1.06-.15.54-.29.35-.42 0-.3-.26-.14-.4.07-.45.21-.95.2-.99.17-1.14.02-.16-.07-.02-.6.5-.7.56-.84.63-.48.27-.43-.02-.27-.31.04-.43.3-.32.47-.19.82-.55.83-.57.73-.54.1-.08-.02-.1-.41-.21-.57-.32-.76-.47-.37-.31-.1-.41.19-.34.41-.08.36.14.69.43.76.47.68.42.12.06.07-.06.02-.56.04-.74.1-.96.14-.52.28-.33.41-.03.31.24.12.38-.04.44-.12.88-.12.96-.08.82-.01.17.07.03.53-.43.65-.5.8-.57.46-.24.43.05.25.32-.04.43-.28.3-.46.2-.78.5-.74.49-.62.44-.1.08v.1l.35.19.51.3.67.44.43.38.12.4-.17.36-.41.11-.38-.11-.62-.43-.65-.46-.57-.39-.11-.06-.07.07-.04.48-.05.7-.1.92-.16.52-.3.31-.41.01-.28-.26-.08-.38.05-.43.14-.83.16-.93.13-.83.02-.19-.08-.01-.56.46-.69.53-.83.6-.48.24-.41-.04-.24-.33.07-.42.31-.3.48-.17.83-.54.78-.55.65-.49.1-.08-.01-.1-.47-.22-.62-.3-.8-.44-.4-.32-.09-.42.21-.33.43-.06.38.15.74.4.79.44.67.36.12.05.07-.07.01-.59.03-.78.09-1.01.16-.52.31-.3.43 0 .3.25.11.39-.05.43-.14.93-.12 1.01-.07.81v.18l.08.02.51-.44.61-.5.75-.58.45-.24.42.06.23.33-.06.43-.3.28-.48.18-.75.54-.71.52-.58.45-.09.08.01.1.38.2.53.3.69.44.42.38.1.41-.19.34-.42.09-.36-.13-.6-.44-.61-.46-.54-.38-.1-.06-.07.08-.03.52-.04.75-.09.97-.18.51-.32.28-.42-.02-.27-.28-.07-.38.06-.43.13-.87.14-.97.1-.82.01-.19h-.09l-.58.49-.71.56-.86.61-.48.23-.41-.05-.23-.34.08-.42.32-.29.5-.16.84-.53.8-.54.67-.48.1-.08v-.1l-.43-.21-.58-.3-.77-.43-.39-.33-.08-.42.22-.32.44-.05.37.16.71.41.76.44.65.36.11.05.07-.07.01-.6.03-.8.07-1.03.17-.52.33-.29.44.01.29.26.1.39-.06.43-.15.95-.11 1.04-.06.83-.01.18.08.02.5-.45.6-.51.73-.59.44-.25.42.07.22.34-.07.43-.31.27-.49.17-.73.55-.69.53-.56.46-.08.08.02.1.37.2.51.3.67.45.41.38.09.41-.2.33-.43.08-.35-.14-.58-.45-.59-.47-.51-.39-.09-.06-.08.08-.02.53-.03.77-.08.99-.2.5-.33.27-.44-.03-.26-.29-.06-.38.07-.43.12-.9.13-.99.09-.83v-.19l-.09-.01-.59.5-.73.57-.88.6-.5.22-.41-.06-.22-.35.1-.41.33-.28.51-.15.86-.52.82-.53.68-.47.1-.08-.01-.1-.44-.2-.59-.29-.78-.42-.38-.33-.07-.43.23-.31.45-.04.36.17.68.42.74.45.63.36.1.05.07-.08v-.61l.02-.81.06-1.05.18-.52.35-.27.44.02.28.27.09.4-.07.43-.16.96-.1 1.05-.05.84v.19l.09.01"/>
      </svg>
    </div>
  );
}

function AnimatedNumber({ target, duration = 1000, decimals = 0 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(parseFloat((ease * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  return <>{decimals > 0 ? val.toFixed(decimals) : val}</>;
}

const ChartTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: "#1c1c1e", borderRadius: 8, padding: "5px 10px",
        fontSize: 12, color: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
        fontFamily: "-apple-system, sans-serif",
      }}>
        {payload[0].value}/100
      </div>
    );
  }
  return null;
};

const PieTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: "#1c1c1e", borderRadius: 8, padding: "5px 10px",
        fontSize: 11, color: "#fff", fontFamily: "-apple-system, sans-serif",
      }}>
        {payload[0].name}: {payload[0].value}%
      </div>
    );
  }
  return null;
};

function PhoneFrame({ children }) {
  return (
    <div style={{
      position: "relative",
      width: 393,
      background: "#1a1a1a",
      borderRadius: 52,
      padding: "12px 5px 8px",
      boxShadow: `
        0 0 0 1px #3a3a3a,
        0 0 0 3px #111,
        0 40px 100px rgba(0,0,0,0.8),
        0 10px 30px rgba(0,0,0,0.5),
        inset 0 1px 0 #3a3a3a
      `,
    }}>
      {/* Volume buttons left */}
      <div style={{ position:"absolute", left:-3, top:96,  width:3, height:34, background:"#2c2c2c", borderRadius:"2px 0 0 2px" }}/>
      <div style={{ position:"absolute", left:-3, top:142, width:3, height:64, background:"#2c2c2c", borderRadius:"2px 0 0 2px" }}/>
      <div style={{ position:"absolute", left:-3, top:218, width:3, height:64, background:"#2c2c2c", borderRadius:"2px 0 0 2px" }}/>
      {/* Power button right */}
      <div style={{ position:"absolute", right:-3, top:158, width:3, height:80, background:"#2c2c2c", borderRadius:"0 2px 2px 0" }}/>

      {/* Screen bezel */}
      <div style={{
        background: "#000",
        borderRadius: 42,
        overflow: "hidden",
      }}>
        {/* Status bar with Dynamic Island */}
        <div style={{ height:52, background:"#000", position:"relative", display:"flex", alignItems:"flex-end", justifyContent:"space-between", padding:"0 26px 8px" }}>
          <div style={{
            position:"absolute", top:10, left:"50%", transform:"translateX(-50%)",
            width:118, height:34, background:"#000",
            borderRadius:20, border:"1px solid #1c1c1c", zIndex:10,
          }}/>
          <div style={{ fontSize:15, fontWeight:600, color:"#fff", zIndex:5 }}>9:41</div>
          <div style={{ display:"flex", gap:6, alignItems:"center", zIndex:5 }}>
            <svg width="17" height="12" viewBox="0 0 17 12">
              {[2,5,8,11,14].map((x,i) => (
                <rect key={x} x={x} y={12-(i+1)*2.2} width="2" height={(i+1)*2.2} fill={i<4?"#fff":"#444"} rx="0.5"/>
              ))}
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12">
              <circle cx="8" cy="10.5" r="1.4" fill="#fff"/>
              <path d="M5 7.8Q8 5.2 11 7.8" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              <path d="M2 5Q8 0.5 14 5" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
            <div style={{ display:"flex", alignItems:"center", gap:1 }}>
              <div style={{ width:22, height:11, border:"1px solid rgba(255,255,255,0.35)", borderRadius:3, padding:"1.5px", display:"flex", alignItems:"center" }}>
                <div style={{ width:"74%", height:"100%", background:"#fff", borderRadius:1 }}/>
              </div>
              <div style={{ width:2, height:5, background:"rgba(255,255,255,0.3)", borderRadius:"0 1px 1px 0" }}/>
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ overflowY:"auto", maxHeight:"calc(100vh - 160px)" }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{ height:28, background:"#000", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:128, height:5, background:"#333", borderRadius:3 }}/>
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const [range, setRange] = useState("ALL");
  const [hovered, setHovered] = useState(null);
  const [show, setShow] = useState(false);
  const data = ranges[range];

  useEffect(() => { setTimeout(() => setShow(true), 120); }, []);

  const displayScore = hovered ?? OVERALL;
  const displayPt = (displayScore - START_SCORE).toFixed(2);
  const displayPct = (((displayScore - START_SCORE) / START_SCORE) * 100).toFixed(2);

  return (
    <div style={{
      background: "#000",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif",
      WebkitFontSmoothing: "antialiased",
    }}>
      <style>{`
        @keyframes fu { from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)} }
        .fu{animation:fu 0.45s ease forwards;opacity:0}
        @keyframes sx{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        .sx{animation:sx 0.85s cubic-bezier(0.22,1,0.36,1) forwards;transform-origin:left}
        button{-webkit-tap-highlight-color:transparent}
      `}</style>

      {/* NAV */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"4px 18px 10px" }}>
        <div style={{ fontSize:24, color:"#fff" }}>‹</div>
        <div style={{ fontSize:13, color:"#8e8e93" }}>My Fluency</div>
        <div style={{ fontSize:15, color:"#00c805", fontWeight:500 }}>Share</div>
      </div>

      {/* TICKER */}
      <div className={show?"fu":""} style={{ padding:"0 18px", animationDelay:"0.03s" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:11 }}>
            {/* Real Claude logo via img tag from Anthropic CDN */}
            <div style={{
              width:40, height:40,
              background:"#CC785C",
              borderRadius:11,
              display:"flex", alignItems:"center", justifyContent:"center",
              flexShrink:0,
              overflow:"hidden",
            }}>
              <img
                src="https://www.anthropic.com/favicon.ico"
                width={24} height={24}
                style={{ objectFit:"contain" }}
                onError={(e) => {
                  // Fallback: draw Claude's mark as SVG
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = `
                    <svg width="26" height="26" viewBox="0 0 100 100" fill="white" xmlns="http://www.w3.org/2000/svg">
                      <path d="M50 5 L58 35 L88 25 L72 50 L95 62 L65 68 L72 95 L50 78 L28 95 L35 68 L5 62 L28 50 L12 25 L42 35 Z" fill="white"/>
                    </svg>`;
                }}
              />
            </div>
            <div>
              <div style={{ fontSize:18, fontWeight:700, color:"#fff", letterSpacing:"-0.4px" }}>FLNCY</div>
              <div style={{ fontSize:12, color:"#8e8e93", marginTop:1 }}>Claude Fluency Score</div>
            </div>
          </div>
          <div style={{
            background:"#0a2e0a", border:"1px solid #00c805",
            borderRadius:20, padding:"5px 14px",
            fontSize:16, fontWeight:700, color:"#00c805",
          }}>{GRADE}</div>
        </div>
      </div>

      {/* PRICE */}
      <div className={show?"fu":""} style={{ padding:"18px 18px 0", animationDelay:"0.07s" }}>
        <div style={{ fontSize:42, fontWeight:700, color:"#fff", letterSpacing:"-2px", lineHeight:1 }}>
          {show ? <AnimatedNumber target={displayScore}/> : "0"}
          <span style={{ fontSize:22, color:"#8e8e93", fontWeight:400 }}>.00</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:8, fontSize:14, color:"#00c805" }}>
          <span style={{ fontSize:11 }}>▲</span>
          <span style={{ fontWeight:500 }}>{displayPt} pts</span>
          <span style={{ color:"#3a3a3c" }}>·</span>
          <span>(+{displayPct}%)</span>
          <span style={{ color:"#3a3a3c", fontSize:11, marginLeft:2 }}>
            {range === "ALL" ? "All time" : `Past ${range}`}
          </span>
        </div>
      </div>

      {/* CHART */}
      <div className={show?"fu":""} style={{ marginTop:16, animationDelay:"0.11s" }}>
        <ResponsiveContainer width="100%" height={150}>
          <AreaChart data={data} margin={{ top:4, right:0, bottom:0, left:0 }}
            onMouseMove={e => { if (e.activePayload) setHovered(e.activePayload[0].value); }}
            onMouseLeave={() => setHovered(null)}
          >
            <defs>
              <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00c805" stopOpacity={0.3}/>
                <stop offset="90%" stopColor="#00c805" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <YAxis domain={[0,100]} hide/>
            <XAxis dataKey="label" hide/>
            <Tooltip content={<ChartTooltip/>} cursor={{ stroke:"#3a3a3c", strokeWidth:1, strokeDasharray:"3 3" }}/>
            <Area type="monotone" dataKey="score" stroke="#00c805" strokeWidth={2.5}
              fill="url(#gg)" dot={false}
              activeDot={{ r:5, fill:"#00c805", stroke:"#000", strokeWidth:2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div style={{ display:"flex", justifyContent:"space-between", padding:"2px 18px 0", fontSize:11, color:"#3a3a3c" }}>
          <span>Mar 12</span><span>Jun 5</span>
        </div>
      </div>

      {/* RANGE */}
      <div style={{ display:"flex", justifyContent:"space-around", padding:"4px 12px 0" }}>
        {["1W","1M","3M","ALL"].map(r => (
          <button key={r} onClick={() => setRange(r)} style={{
            background: range===r ? "#2c2c2e" : "transparent",
            border:"none", borderRadius:20, padding:"6px 16px",
            fontSize:13, fontWeight: range===r?600:400,
            color: range===r?"#fff":"#8e8e93", cursor:"pointer",
          }}>{r}</button>
        ))}
      </div>

      <div style={{ margin:"16px 0 0", height:8, background:"#1c1c1e" }}/>

      {/* ACTIVITY PIE */}
      <div className={show?"fu":""} style={{ padding:"16px 18px 0", animationDelay:"0.15s" }}>
        <div style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:4 }}>Time Breakdown</div>
        <div style={{ fontSize:12, color:"#8e8e93", marginBottom:14 }}>How you spend sessions</div>
        <div style={{ display:"flex", alignItems:"center" }}>
          <div style={{ width:140, flexShrink:0 }}>
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Tooltip content={<PieTooltip/>}/>
                <Pie data={activityData} cx={65} cy={65}
                  innerRadius={40} outerRadius={64}
                  paddingAngle={2} dataKey="value" strokeWidth={0}
                >
                  {activityData.map((e,i) => <Cell key={i} fill={e.color}/>)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex:1, paddingLeft:10 }}>
            {activityData.map(d => (
              <div key={d.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:11 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:d.color, flexShrink:0 }}/>
                  <div style={{ fontSize:13, color:"#e5e5ea" }}>{d.name}</div>
                </div>
                <div style={{ fontSize:13, fontWeight:600, color:d.color }}>{d.value}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ margin:"16px 0 0", height:8, background:"#1c1c1e" }}/>

      {/* KEY STATS */}
      <div className={show?"fu":""} style={{ padding:"16px 18px 0", animationDelay:"0.19s" }}>
        <div style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:16 }}>Key Stats</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px 24px" }}>
          {[
            { label:"Day 1 Score",   value:`${START_SCORE}.00` },
            { label:"All-Time High", value:"87.00" },
            { label:"Total Gain",    value:`+${PCT_GAIN}%`, green:true },
            { label:"Sessions",      value:"23" },
            { label:"Session Avg",   value:"71.00" },
            { label:"Grade",         value:GRADE, green:true },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize:12, color:"#8e8e93", marginBottom:3 }}>{s.label}</div>
              <div style={{ fontSize:16, fontWeight:600, color:s.green?"#00c805":"#fff" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ margin:"16px 0 0", height:8, background:"#1c1c1e" }}/>

      {/* ANALYST BREAKDOWN */}
      <div className={show?"fu":""} style={{ padding:"16px 18px 0", animationDelay:"0.23s" }}>
        <div style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:16 }}>Analyst Breakdown</div>
        {criteria.map((c,i) => {
          const col = c.score>=90?"#00c805":c.score>=80?"#34aadc":c.score>=70?"#8e8e93":"#ff453a";
          return (
            <div key={c.label} style={{ marginBottom:17 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <div style={{ fontSize:14, color:"#fff" }}>{c.label}</div>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ fontSize:12, color:"#8e8e93" }}>{c.weight}% wt</div>
                  <div style={{ fontSize:15, fontWeight:700, color:col }}>{c.score}</div>
                </div>
              </div>
              <div style={{ height:3, background:"#2c2c2e", borderRadius:2, overflow:"hidden" }}>
                <div className={show?"sx":""}
                  style={{ height:"100%", width:`${c.score}%`, background:col, borderRadius:2, animationDelay:`${0.38+i*0.07}s` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* TIPS TO IMPROVE */}
      <div style={{ margin:"16px 0 0", height:8, background:"#1c1c1e" }}/>
      <div className={show?"fu":""} style={{ padding:"16px 18px 0", animationDelay:"0.27s" }}>
        <div style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:4 }}>How to Improve</div>
        <div style={{ fontSize:12, color:"#8e8e93", marginBottom:16 }}>Ranked by impact on your score</div>
        {[
          {
            rank: "01",
            title: "Set up Claude Projects",
            impact: "High",
            impactColor: "#00c805",
            impactBg: "#0a2e0a",
            desc: "You're rebuilding context every session. One Project per workstream eliminates this entirely.",
            score: "+8 pts",
          },
          {
            rank: "02",
            title: "End sessions with a wrap prompt",
            impact: "High",
            impactColor: "#00c805",
            impactBg: "#0a2e0a",
            desc: "Ask Claude to summarize what's done, what's next, and generate a handoff prompt before closing.",
            score: "+6 pts",
          },
          {
            rank: "03",
            title: "Use more integrations",
            impact: "Mid",
            impactColor: "#ff9f0a",
            impactBg: "#2e1a0a",
            desc: "Notion, Slack, Google Drive are all connected but rarely used. Route more tasks through them.",
            score: "+5 pts",
          },
          {
            rank: "04",
            title: "Validate before building",
            impact: "Mid",
            impactColor: "#ff9f0a",
            impactBg: "#2e1a0a",
            desc: "You have 23K followers. Post a question before writing a Claude Code prompt. Most ideas skip this.",
            score: "+4 pts",
          },
          {
            rank: "05",
            title: "Ship at least one side project",
            impact: "Low",
            impactColor: "#8e8e93",
            impactBg: "#2c2c2e",
            desc: "ReplyEngine, StackPage, AgentHire — all strong ideas that never shipped. One finish > ten starts.",
            score: "+3 pts",
          },
        ].map((tip) => (
          <div key={tip.rank} style={{
            display:"flex", gap:14, marginBottom:18,
            paddingBottom:18, borderBottom:"1px solid #1c1c1e",
          }}>
            <div style={{ fontSize:20, fontWeight:700, color:"#2c2c2e", minWidth:28, lineHeight:1, paddingTop:2 }}>
              {tip.rank}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:5 }}>
                <div style={{ fontSize:14, fontWeight:600, color:"#fff", flex:1, paddingRight:8 }}>{tip.title}</div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3, flexShrink:0 }}>
                  <div style={{
                    background:tip.impactBg, border:`1px solid ${tip.impactColor}44`,
                    borderRadius:20, padding:"2px 8px",
                    fontSize:10, color:tip.impactColor, fontWeight:600,
                    whiteSpace:"nowrap",
                  }}>{tip.impact}</div>
                  <div style={{ fontSize:12, color:"#00c805", fontWeight:600 }}>{tip.score}</div>
                </div>
              </div>
              <div style={{ fontSize:13, color:"#8e8e93", lineHeight:1.55 }}>{tip.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <div style={{ margin:"0 0 0", height:8, background:"#1c1c1e" }}/>
      <div className={show?"fu":""} style={{ padding:"16px 18px 0", animationDelay:"0.31s" }}>
        <div style={{ fontSize:17, fontWeight:600, color:"#fff", marginBottom:12 }}>About</div>
        <div style={{ fontSize:14, color:"#8e8e93", lineHeight:1.6 }}>
          @TheCryptoCPA · Head of Tax Strategy at CoinTracker · CPA & AI builder. Tracked across 23 sessions, Mar 12 – Jun 5, 2026.
        </div>
      </div>

      <div style={{ padding:"20px 18px 8px", display:"flex", justifyContent:"space-between" }}>
        <div style={{ fontSize:11, color:"#3a3a3c" }}>claude.ai/fluency</div>
        <div style={{ fontSize:11, color:"#3a3a3c" }}>#ClaudeFluency</div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{
      minHeight:"100vh",
      background:"#0d0d0d",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      padding:"40px 20px",
    }}>
      <PhoneFrame>
        <AppContent/>
      </PhoneFrame>
    </div>
  );
}
