import { useState, useMemo, useEffect } from "react";
import {
  Home, TrendingUp, Landmark, ClipboardList, ArrowLeftRight,
  ChevronDown, ChevronRight, MapPin, Train, Car, TreePine, Shield,
  GraduationCap, Heart, Star, Waves, Building2, Stethoscope,
  ShoppingBag, Users, Sun, ArrowUpRight, Check, Info, Target,
  DollarSign, Wallet, PiggyBank, BarChart3, Calculator, Baby,
  Utensils, Wifi, Shirt, Dumbbell, Plane, Sparkles, CircleDot,
  ChevronsRight, BadgeCheck, Scale, Eye, Flower2
} from "lucide-react";

const P = {
  bg: "#FAFAF7", surface: "#FFFFFF", surfaceAlt: "#F5F4F0", surfaceWarm: "#FAF8F5",
  ink: "#1A1A1A", inkSoft: "#3D3D3D", inkMuted: "#7A7A72", inkFaint: "#B5B5AD",
  border: "#E8E7E3", borderLight: "#F0EFEB",
  pine: "#2D5A3D", pineLight: "#E8F0EA", pineMid: "#3A7A50",
  clay: "#C4713B", clayLight: "#FDF3EC",
  sea: "#2E5C7B", seaLight: "#EBF2F7",
  berry: "#8B3A5C", berryLight: "#F6EDF1",
  gold: "#A68B3C", goldLight: "#FBF7EC",
  stone: "#6B6B63",
  crimson: "#B33A3A", crimsonLight: "#FDECEC",
  sh2: "0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
  sh3: "0 8px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
};

function GlobalStyles() {
  useEffect(() => {
    if (document.getElementById("shp-styles")) return;
    const s = document.createElement("style"); s.id = "shp-styles";
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;14..32,400;14..32,500;14..32,600;14..32,700;14..32,800&display=swap');
      .shp * { box-sizing: border-box; }
      .shp { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; -webkit-font-smoothing: antialiased; }
      .shp h1,.shp h2,.shp h3 { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
      .shp input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 3px; background: ${P.border}; outline: none; }
      .shp input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; background: ${P.pine}; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.2); cursor: pointer; transition: transform 0.15s; }
      .shp input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.15); }
      .shp input[type=range]::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; background: ${P.pine}; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.2); cursor: pointer; }
      .shp-card { transition: box-shadow 0.2s ease; }
      .shp-card:hover { box-shadow: ${P.sh3}; }
      .shp-tab { position: relative; }
      .shp-tab::after { content: ''; position: absolute; bottom: -1px; left: 50%; width: 0; height: 2px; background: ${P.pine}; transition: all 0.25s ease; transform: translateX(-50%); }
      .shp-tab[data-active="true"]::after { width: 100%; }
      .shp-fadein { animation: shpFade 0.35s ease both; }
      @keyframes shpFade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      .shp-bar-fill { transition: width 0.6s cubic-bezier(0.4,0,0.2,1); }
    `;
    document.head.appendChild(s);
  }, []);
  return null;
}

const Card = ({ children, style, className = "" }) => (
  <div className={"shp-card " + className} style={{ background: P.surface, borderRadius: 16, padding: "28px 32px", border: "1px solid " + P.border, boxShadow: P.sh2, ...style }}>{children}</div>
);

const SectionHead = ({ icon: Icon, title, sub }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: P.pineLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={22} color={P.pine} strokeWidth={1.8} />
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 700, color: P.ink, margin: 0, letterSpacing: -0.5 }}>{title}</h2>
    </div>
    {sub && <p style={{ fontSize: 15, color: P.inkMuted, margin: "8px 0 0 58px", lineHeight: 1.5 }}>{sub}</p>}
  </div>
);

const Toggle = ({ on, onChange, color = P.pine }) => (
  <button onClick={() => onChange(!on)} style={{
    width: 52, height: 30, borderRadius: 15, padding: 2, border: "none", cursor: "pointer",
    background: on ? color : P.border, transition: "background 0.25s ease",
    display: "flex", alignItems: "center", flexShrink: 0,
  }}>
    <div style={{
      width: 26, height: 26, borderRadius: 13, background: "#fff",
      boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
      transform: on ? "translateX(22px)" : "translateX(0)",
      transition: "transform 0.2s cubic-bezier(0.4,0,0.2,1)",
    }} />
  </button>
);

const RangeSlider = ({ value, onChange, min, max, step, label, suffix = "", color = P.pine, disabled }) => (
  <div style={{ opacity: disabled ? 0.35 : 1, pointerEvents: disabled ? "none" : "auto" }}>
    <div style={{ display: "flex", justifyContent: label ? "space-between" : "flex-end", marginBottom: 10, alignItems: "baseline" }}>
      {label && <span style={{ fontSize: 13, color: P.inkMuted, fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase" }}>{label}</span>}
      <span style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'Inter',sans-serif", letterSpacing: -0.5 }}>{value.toLocaleString()}<span style={{ fontSize: 14, fontWeight: 400, color: P.inkMuted, marginLeft: 3 }}>{suffix}</span></span>
    </div>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} />
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: P.inkFaint, marginTop: 6 }}>
      <span>{min.toLocaleString()}{suffix}</span><span>{max.toLocaleString()}{suffix}</span>
    </div>
  </div>
);

const ProgressBar = ({ value, max, color = P.pine, h = 6 }) => (
  <div style={{ background: P.borderLight, borderRadius: h, height: h, width: "100%", overflow: "hidden" }}>
    <div className="shp-bar-fill" style={{ width: Math.min((value / max) * 100, 100) + "%", height: "100%", background: color, borderRadius: h }} />
  </div>
);

const Pill = ({ children, color = P.pine, bg, icon: Icon }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 600, padding: "6px 14px", borderRadius: 8, color, background: bg || (color + "12"), letterSpacing: 0.2 }}>
    {Icon && <Icon size={14} strokeWidth={2} />}{children}
  </span>
);

const Metric = ({ label, value, sub, color = P.ink }) => (
  <div style={{ textAlign: "center", flex: 1, minWidth: 120 }}>
    <div style={{ fontSize: 12, color: P.inkFaint, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontWeight: 600 }}>{label}</div>
    <div style={{ fontSize: 32, fontWeight: 700, color, letterSpacing: -0.5, fontFamily: "'Inter',sans-serif", lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 13, color: P.inkMuted, marginTop: 4 }}>{sub}</div>}
  </div>
);

const StarRating = ({ n, max = 5, color = P.gold }) => (
  <div style={{ display: "flex", gap: 3 }}>
    {Array.from({ length: max }, (_, i) => (
      <Star key={i} size={16} fill={i < n ? color : "none"} color={i < n ? color : P.border} strokeWidth={1.5} />
    ))}
  </div>
);

const AREAS = [
  { id:"kista",name:"Kista",muni:"Stockholm",transit:"Metro (Blue Line)",commute:18,target:"T-Centralen",sqmL:27000,sqmH:38000,p3L:2000,p3H:2800,newMetro:false,carNeeded:false,schools:4,hospital:true,nature:"Järvafältet",lake:false,shop:"Kista Galleria",swedish:2,safety:3,family:4,growth:5,note:"Tech hub and your current area. Affordable but mixed demographics. Close to Ericsson HQ. Major development underway." },
  { id:"barkarby",name:"Barkarbystaden",muni:"Järfälla",transit:"Pendeltåg + New Metro 2026",commute:22,target:"T-Centralen",sqmL:45000,sqmH:60000,p3L:2800,p3H:3800,newMetro:true,carNeeded:false,schools:5,hospital:false,nature:"Järvafältet",lake:false,shop:"Barkarby Outlet, IKEA",swedish:4,safety:5,family:5,growth:8,note:"Brand new city district with metro arriving 2026. Premium new-builds, very modern and family-oriented. Prices rising fast." },
  { id:"ursvik",name:"Ursvik",muni:"Sundbyberg",transit:"Tvärbanan + Bus",commute:25,target:"T-Centralen",sqmL:45000,sqmH:58000,p3L:2700,p3H:3600,newMetro:false,carNeeded:false,schools:4,hospital:false,nature:"Ursvik trails",lake:false,shop:"Sundbyberg Centrum",swedish:4,safety:4,family:4,growth:6,note:"Modern development area with tvärbanan connection. Close to Sundbyberg centrum. Growing rapidly with young families." },
  { id:"helenelund",name:"Helenelund",muni:"Sollentuna",transit:"Pendeltåg",commute:15,target:"Stockholm C",sqmL:35000,sqmH:48000,p3L:2200,p3H:3200,newMetro:false,carNeeded:false,schools:4,hospital:false,nature:"Järvafältet, Edsviken",lake:true,shop:"Sollentuna Centrum",swedish:4,safety:5,family:5,growth:5,note:"Very close to Kista by bus. Fast pendeltåg to city. Near Edsviken lake. Quiet Swedish residential area with great schools." },
  { id:"haggvik",name:"Häggvik",muni:"Sollentuna",transit:"Pendeltåg",commute:18,target:"Stockholm C",sqmL:32000,sqmH:45000,p3L:2000,p3H:2800,newMetro:false,carNeeded:true,schools:4,hospital:false,nature:"Rösjön lake",lake:true,shop:"Häggvik retail (IKEA)",swedish:4,safety:5,family:4,growth:5,note:"Large retail area, very affordable. Fast pendeltåg. Rösjön lake nearby. Car-friendly with excellent E4 highway access." },
  { id:"upplands_vasby",name:"Upplands Väsby",muni:"Upplands Väsby",transit:"Pendeltåg",commute:28,target:"Stockholm C",sqmL:28000,sqmH:38000,p3L:1800,p3H:2500,newMetro:false,carNeeded:true,schools:4,hospital:true,nature:"Fysingen lake, forests",lake:true,shop:"Väsby Centrum",swedish:4,safety:4,family:4,growth:5,note:"Very affordable with spacious apartments. Direct pendeltåg. Near Arlanda. Lakes and forests. Swedish small-town character." },
  { id:"hasselby",name:"Hässelby Strand",muni:"Stockholm",transit:"Metro (Blue Line)",commute:35,target:"T-Centralen",sqmL:35000,sqmH:48000,p3L:2200,p3H:3200,newMetro:false,carNeeded:false,schools:4,hospital:false,nature:"Mälaren lakefront",lake:true,shop:"Hässelby Strand C",swedish:4,safety:4,family:5,growth:4,note:"Beautiful Lake Mälaren waterfront. Direct metro connection. Swedish-majority, family-oriented. Swimming spots and nature trails." },
  { id:"vallingby",name:"Vällingby",muni:"Stockholm",transit:"Metro (Blue Line)",commute:30,target:"T-Centralen",sqmL:38000,sqmH:50000,p3L:2400,p3H:3400,newMetro:false,carNeeded:false,schools:5,hospital:false,nature:"Grimsta naturreservat",lake:false,shop:"Vällingby Centrum (large)",swedish:4,safety:4,family:5,growth:5,note:"Sweden's first planned suburb with historic charm. Large shopping centre. Grimsta nature reserve. Great cultural scene." },
  { id:"alvsjo",name:"Älvsjö",muni:"Stockholm",transit:"Pendeltåg",commute:12,target:"Stockholm C",sqmL:45000,sqmH:60000,p3L:2800,p3H:3800,newMetro:false,carNeeded:true,schools:4,hospital:false,nature:"Solberga, Långsjön",lake:true,shop:"Älvsjö station area",swedish:4,safety:5,family:5,growth:5,note:"Fastest pendeltåg commute at just 12 min. Stockholm Exhibition Center. Villa areas, very Swedish. Långsjön lake nearby." },
  { id:"farsta",name:"Farsta",muni:"Stockholm",transit:"Metro (Green Line)",commute:20,target:"T-Centralen",sqmL:40000,sqmH:55000,p3L:2400,p3H:3200,newMetro:false,carNeeded:false,schools:4,hospital:true,nature:"Fagersjöskogen",lake:true,shop:"Farsta Centrum (huge)",swedish:3,safety:3,family:4,growth:5,note:"Fast metro connection. Enormous shopping centre. Good lake access. Active gentrification improving the area steadily." },
  { id:"nynashamn",name:"Nynäshamn",muni:"Nynäshamn",transit:"Pendeltåg",commute:55,target:"Stockholm C",sqmL:18000,sqmH:28000,p3L:1200,p3H:1800,newMetro:false,carNeeded:true,schools:3,hospital:false,nature:"Archipelago, coast",lake:false,shop:"Small town centre",swedish:5,safety:5,family:4,growth:4,note:"Most affordable option. Coastal living with archipelago access. Very Swedish small town. Ferry to Gotland. Longest commute." },
  { id:"salem",name:"Salem / Rönninge",muni:"Salem",transit:"Pendeltåg",commute:32,target:"Stockholm C",sqmL:25000,sqmH:38000,p3L:1600,p3H:2400,newMetro:false,carNeeded:true,schools:5,hospital:false,nature:"Bornsjön, forests",lake:true,shop:"Rönninge Centrum",swedish:5,safety:5,family:5,growth:5,note:"Idyllic Swedish suburb. Bornsjön nature reserve. Top-rated schools. Exceptionally safe. Perfect for families who love nature." },
  { id:"jakobsberg",name:"Jakobsberg",muni:"Järfälla",transit:"Pendeltåg",commute:20,target:"Stockholm C",sqmL:30000,sqmH:42000,p3L:1900,p3H:2800,newMetro:false,carNeeded:true,schools:4,hospital:true,nature:"Järfälla forests",lake:false,shop:"Jakobsberg Centrum",swedish:3,safety:4,family:4,growth:5,note:"Fast pendeltåg. Hospital access. Large centrum. Affordable 3-room apartments. Adjacent to new Barkarby development." },
  { id:"taby",name:"Täby",muni:"Täby",transit:"Roslagsbanan",commute:30,target:"Stockholms Östra",sqmL:45000,sqmH:62000,p3L:2800,p3H:4000,newMetro:false,carNeeded:true,schools:5,hospital:true,nature:"Täby IP, parks",lake:false,shop:"Täby Centrum (huge)",swedish:5,safety:5,family:5,growth:5,note:"Premium suburb with excellent schools. Very Swedish. Enormous mall. Higher price but outstanding quality of life." },
  { id:"haninge",name:"Handen / Haninge",muni:"Haninge",transit:"Pendeltåg",commute:28,target:"Stockholm C",sqmL:25000,sqmH:38000,p3L:1600,p3H:2400,newMetro:false,carNeeded:true,schools:4,hospital:false,nature:"Tyresta National Park",lake:true,shop:"Haninge Centrum",swedish:4,safety:4,family:4,growth:5,note:"Gateway to Tyresta National Park. Fast pendeltåg. Very affordable. New Vega area under development." },
  { id:"flemingsberg",name:"Flemingsberg",muni:"Huddinge",transit:"Pendeltåg",commute:18,target:"Stockholm C",sqmL:28000,sqmH:40000,p3L:1800,p3H:2600,newMetro:false,carNeeded:true,schools:4,hospital:true,nature:"Flemingsbergsskogen",lake:false,shop:"Skärholmen nearby",swedish:3,safety:3,family:3,growth:6,note:"Fast commute with Karolinska hospital campus. University area. Affordable. Heavy development with strong price growth." },
];

function BudgetTab({ state, set }) {
  const { husbandOn, wifeOn, husbandSalary, wifeSalary, rentOn, rent, foodOn, food, transportOn, transport, utilitiesOn, utilities, insuranceOn, insurance, babyOn, baby, miscOn, misc, indiaOn, india, clothingOn, clothing, gymOn, gym, savingsMonths } = state;
  const netIncome = (husbandOn ? husbandSalary : 0) + (wifeOn ? wifeSalary : 0) + 1250;
  const expenses = [
    { key:"rent",on:rentOn,val:rent,label:"Rent / Housing",icon:Home,color:P.crimson,tk:"rentOn",max:25000 },
    { key:"food",on:foodOn,val:food,label:"Groceries & Dining",icon:Utensils,color:P.clay,tk:"foodOn",max:15000 },
    { key:"transport",on:transportOn,val:transport,label:"Transport",icon:Train,color:P.sea,tk:"transportOn",max:6000 },
    { key:"utilities",on:utilitiesOn,val:utilities,label:"Utilities & Internet",icon:Wifi,color:P.stone,tk:"utilitiesOn",max:5000 },
    { key:"insurance",on:insuranceOn,val:insurance,label:"Insurance",icon:Shield,color:P.pine,tk:"insuranceOn",max:3000 },
    { key:"baby",on:babyOn,val:baby,label:"Baby Expenses",icon:Baby,color:P.berry,tk:"babyOn",max:8000 },
    { key:"clothing",on:clothingOn,val:clothing,label:"Clothing & Personal",icon:Shirt,color:P.sea,tk:"clothingOn",max:5000 },
    { key:"gym",on:gymOn,val:gym,label:"Gym & Subscriptions",icon:Dumbbell,color:P.pine,tk:"gymOn",max:3000 },
    { key:"misc",on:miscOn,val:misc,label:"Entertainment",icon:Sparkles,color:P.stone,tk:"miscOn",max:8000 },
    { key:"india",on:indiaOn,val:india,label:"Family Support (India)",icon:Plane,color:P.clay,tk:"indiaOn",max:20000 },
  ];
  const totalExp = expenses.reduce((s,i) => s + (i.on ? i.val : 0), 0);
  const savings = netIncome - totalExp;
  const projections = [6,12,18,24].map(m => ({ m, total: savings * m }));

  return (
    <div className="shp-fadein" style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <Card>
        <SectionHead icon={Wallet} title="Monthly Income" sub="Toggle each salary independently to model different scenarios" />
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16 }}>
          {[
            { on:husbandOn,onKey:"husbandOn",val:husbandSalary,valKey:"husbandSalary",label:"Husband",color:P.pine,bg:P.pineLight },
            { on:wifeOn,onKey:"wifeOn",val:wifeSalary,valKey:"wifeSalary",label:"Wife",color:P.clay,bg:P.clayLight },
          ].map((s,i) => (
            <div key={i} style={{ background:s.bg,borderRadius:12,padding:22 }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16 }}>
                <div><div style={{ fontSize:17,fontWeight:600,color:P.ink }}>{s.label}</div><div style={{ fontSize:13,color:P.inkMuted }}>After tax</div></div>
                <Toggle on={s.on} onChange={v => set({ [s.onKey]: v })} color={s.color} />
              </div>
              <RangeSlider value={s.val} onChange={v => set({ [s.valKey]: v })} min={0} max={100000} step={1000} label="Net salary" suffix=" SEK" color={s.color} disabled={!s.on} />
            </div>
          ))}
        </div>
        <div style={{ display:"flex",justifyContent:"center",gap:40,marginTop:24,padding:"22px 28px",background:P.surfaceAlt,borderRadius:12 }}>
          <Metric label="Total Net Income" value={netIncome.toLocaleString()} sub="incl. barnbidrag 1,250" color={P.pine} />
        </div>
      </Card>

      <Card>
        <SectionHead icon={BarChart3} title="Monthly Expenses" sub="Each category can be toggled and adjusted — share with friends for their own planning" />
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:12 }}>
          {expenses.map(item => { const Icon = item.icon; return (
            <div key={item.key} style={{ borderRadius:12,padding:"16px 20px",border:"1px solid " + (item.on ? item.color+"30" : P.borderLight),background:item.on ? P.surface : P.surfaceAlt,transition:"all 0.2s" }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",gap:12 }}>
                <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                  <Icon size={18} color={item.on ? item.color : P.inkFaint} strokeWidth={1.8} />
                  <span style={{ fontSize:15,fontWeight:500,color:item.on ? P.ink : P.inkMuted }}>{item.label}</span>
                </div>
                <Toggle on={item.on} onChange={v => set({ [item.tk]: v })} color={item.color} />
              </div>
              {item.on && <div style={{ marginTop:14 }}><RangeSlider value={item.val} onChange={v => set({ [item.key]: v })} min={0} max={item.max} step={500} suffix=" SEK" color={item.color} /></div>}
            </div>
          ); })}
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginTop:24,paddingTop:20,borderTop:"1px solid "+P.border }}>
          <Metric label="Expenses" value={totalExp.toLocaleString()} color={P.crimson} />
          <Metric label="Monthly Savings" value={savings.toLocaleString()} color={savings >= 0 ? P.pine : P.crimson} />
          <Metric label="Savings Rate" value={(netIncome > 0 ? Math.round((savings/netIncome)*100) : 0)+"%"} color={P.sea} />
        </div>
      </Card>

      <Card>
        <SectionHead icon={TrendingUp} title="Savings Projection" sub="Adjust the timeline to visualise your accumulation path" />
        <RangeSlider value={savingsMonths} onChange={v => set({ savingsMonths: v })} min={3} max={36} step={1} label="Saving Period" suffix=" months" color={P.pine} />
        <div style={{ marginTop:24,background:P.pineLight,borderRadius:14,padding:28,textAlign:"center" }}>
          <div style={{ fontSize:14,color:P.pine,fontWeight:600,letterSpacing:0.5,textTransform:"uppercase" }}>Projected total after {savingsMonths} months</div>
          <div style={{ fontSize:48,fontWeight:800,color:P.pine,letterSpacing:-1.5,fontFamily:"'Inter',sans-serif",margin:"8px 0" }}>{(savings*savingsMonths).toLocaleString()} <span style={{ fontSize:20,fontWeight:400 }}>SEK</span></div>
          <div style={{ fontSize:14,color:P.inkMuted }}>{savings*savingsMonths >= 250000 ? "Sufficient for a 2.5M apartment at 10% down" : savings*savingsMonths >= 200000 ? "Sufficient for a 2.0M apartment at 10% down" : savings*savingsMonths >= 150000 ? "Sufficient for a 1.5M apartment at 10% down" : "Continue saving — target at least 150K–250K"}</div>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginTop:18 }}>
          {projections.map(p => (
            <div key={p.m} style={{ background:P.surfaceAlt,borderRadius:10,padding:"18px 14px",textAlign:"center" }}>
              <div style={{ fontSize:12,color:P.inkFaint,textTransform:"uppercase",letterSpacing:0.8,fontWeight:600 }}>{p.m} months</div>
              <div style={{ fontSize:24,fontWeight:700,color:p.total>=200000?P.pine:P.ink,margin:"6px 0" }}>{p.total>=1000000?(p.total/1000000).toFixed(1)+"M":Math.round(p.total/1000)+"K"}</div>
              <ProgressBar value={p.total} max={800000} color={p.total>=200000?P.pine:P.clay} h={5} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function AreasTab() {
  const [sortBy, setSortBy] = useState("price");
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);
  const sorted = useMemo(() => {
    let list = [...AREAS];
    if (filter === "metro") list = list.filter(a => a.transit.includes("Metro"));
    if (filter === "pendel") list = list.filter(a => a.transit.includes("Pendeltåg"));
    if (filter === "lake") list = list.filter(a => a.lake);
    if (filter === "budget") list = list.filter(a => a.p3L <= 2200);
    if (sortBy === "price") list.sort((a,b) => a.p3L - b.p3L);
    if (sortBy === "commute") list.sort((a,b) => a.commute - b.commute);
    if (sortBy === "swedish") list.sort((a,b) => b.swedish - a.swedish);
    if (sortBy === "growth") list.sort((a,b) => b.growth - a.growth);
    return list;
  }, [sortBy, filter]);

  return (
    <div className="shp-fadein" style={{ display:"flex",flexDirection:"column",gap:16 }}>
      <SectionHead icon={MapPin} title="Area Explorer" sub={AREAS.length + " areas researched — minimum 3 rooms (2 bed + living). Click to expand."} />
      <div style={{ display:"flex",gap:8,flexWrap:"wrap",alignItems:"center" }}>
        {[["all","All",Building2],["metro","Metro",Train],["pendel","Pendeltåg",Train],["lake","Waterfront",Waves],["budget","Under 2.2M",DollarSign]].map(([k,l,Icon]) => (
          <button key={k} onClick={() => setFilter(k)} style={{ display:"flex",alignItems:"center",gap:6,padding:"9px 18px",borderRadius:10,fontSize:14,fontWeight:600,cursor:"pointer",border:"1px solid "+(filter===k?P.pine:P.border),background:filter===k?P.pineLight:P.surface,color:filter===k?P.pine:P.inkMuted,transition:"all 0.15s" }}>
            <Icon size={15} strokeWidth={1.8} />{l}
          </button>
        ))}
        <div style={{ marginLeft:"auto",display:"flex",gap:6,alignItems:"center" }}>
          <span style={{ fontSize:12,color:P.inkFaint,fontWeight:600,textTransform:"uppercase",letterSpacing:0.8,marginRight:6 }}>Sort</span>
          {[["price","Price"],["commute","Commute"],["swedish","Culture"],["growth","Growth"]].map(([k,l]) => (
            <button key={k} onClick={() => setSortBy(k)} style={{ padding:"7px 14px",borderRadius:8,fontSize:13,cursor:"pointer",fontWeight:600,border:"1px solid "+(sortBy===k?P.sea:P.border),background:sortBy===k?P.seaLight:"transparent",color:sortBy===k?P.sea:P.inkMuted }}>{l}</button>
          ))}
        </div>
      </div>
      {sorted.map(a => {
        const isOpen = expanded === a.id;
        const ac = a.transit.includes("Metro") ? P.sea : a.newMetro ? P.pine : P.clay;
        return (
          <Card key={a.id} style={{ borderLeft:"4px solid "+ac,cursor:"pointer",padding:"22px 28px" }}>
            <div onClick={() => setExpanded(isOpen ? null : a.id)}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12 }}>
                <div style={{ flex:1,minWidth:220 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                    <h3 style={{ fontSize:22,fontWeight:700,color:P.ink,margin:0 }}>{a.name}</h3>
                    <span style={{ fontSize:14,color:P.inkMuted }}>— {a.muni}</span>
                    {isOpen ? <ChevronDown size={18} color={P.inkMuted} /> : <ChevronRight size={18} color={P.inkMuted} />}
                  </div>
                  <div style={{ display:"flex",gap:6,marginTop:10,flexWrap:"wrap" }}>
                    <Pill color={ac} icon={Train}>{a.transit}</Pill>
                    <Pill color={P.inkMuted} bg={P.surfaceAlt} icon={ChevronsRight}>{a.commute} min</Pill>
                    {a.newMetro && <Pill color={P.pine} icon={Sparkles}>New Metro</Pill>}
                    {a.lake && <Pill color={P.sea} icon={Waves}>Waterfront</Pill>}
                    {a.hospital && <Pill color={P.berry} icon={Stethoscope}>Hospital</Pill>}
                  </div>
                </div>
                <div style={{ textAlign:"right",minWidth:180 }}>
                  <div style={{ fontSize:26,fontWeight:700,color:P.ink,letterSpacing:-0.5,fontFamily:"'Inter'" }}>{(a.p3L/1000).toFixed(0)}–{(a.p3H/1000).toFixed(0)}<span style={{ fontSize:14,fontWeight:400,color:P.inkMuted }}> x1,000 SEK</span></div>
                  <div style={{ fontSize:13,color:P.inkMuted,marginTop:3 }}>{a.sqmL.toLocaleString()}–{a.sqmH.toLocaleString()} SEK/m²</div>
                </div>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(100px,1fr))",gap:12,marginTop:16,paddingTop:16,borderTop:"1px solid "+P.borderLight }}>
                {[{l:"Swedish",n:a.swedish},{l:"Safety",n:a.safety},{l:"Family",n:a.family},{l:"Schools",n:a.schools},{l:"Growth",text:"+"+a.growth+"%",c:P.pine}].map((s,i) => (
                  <div key={i} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:12,color:P.inkFaint,textTransform:"uppercase",letterSpacing:0.5,marginBottom:4 }}>{s.l}</div>
                    {s.text ? <span style={{ fontSize:15,fontWeight:700,color:s.c }}>{s.text}</span> : <StarRating n={s.n} />}
                  </div>
                ))}
              </div>
            </div>
            {isOpen && (
              <div style={{ marginTop:18,paddingTop:18,borderTop:"1px solid "+P.border }} className="shp-fadein">
                <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,marginBottom:16 }}>
                  {[{icon:TreePine,l:"Nature",v:a.nature},{icon:ShoppingBag,l:"Shopping",v:a.shop},{icon:Car,l:"Car needed",v:a.carNeeded?"Recommended":"Not required"},{icon:PiggyBank,l:"Down payment (10%)",v:(a.p3L*100).toLocaleString()+"–"+(a.p3H*100).toLocaleString()+" SEK"}].map((d,i) => {
                    const DI = d.icon;
                    return (<div key={i} style={{ display:"flex",gap:10,alignItems:"flex-start" }}><DI size={16} color={P.inkMuted} strokeWidth={1.5} style={{ marginTop:3,flexShrink:0 }} /><div><div style={{ fontSize:12,color:P.inkFaint,textTransform:"uppercase",letterSpacing:0.5 }}>{d.l}</div><div style={{ fontSize:15,color:P.ink,fontWeight:500 }}>{d.v}</div></div></div>);
                  })}
                </div>
                <div style={{ background:P.surfaceWarm,borderRadius:10,padding:"14px 20px",fontSize:15,color:P.inkSoft,lineHeight:1.7,borderLeft:"3px solid "+P.gold }}>
                  <Info size={16} color={P.gold} strokeWidth={2} style={{ verticalAlign:"middle",marginRight:8,marginTop:-2 }} />{a.note}
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function MortgageTab({ state, set }) {
  const { mPrice,mDown,mRate,mAmort,mFee,mTaxDeduct,mInsurance,mElec } = state;
  const downAmt = mPrice*(mDown/100); const loan = mPrice - downAmt;
  const monthlyInt = (loan*(mRate/100))/12; const monthlyAmort = (loan*(mAmort/100))/12;
  const taxSave = mTaxDeduct ? monthlyInt*0.3 : 0;
  const total = monthlyInt + monthlyAmort + mFee + mInsurance + mElec - taxSave;
  const grossInc = state.husbandSalary/0.7 + state.wifeSalary/0.7;
  const dti = grossInc > 0 ? (loan/(grossInc*12)).toFixed(1) : "N/A";
  const rows = [
    {l:"Mortgage Interest",v:Math.round(monthlyInt),c:P.clay,icon:Landmark},
    {l:"Amortization",v:Math.round(monthlyAmort),c:P.sea,icon:TrendingUp},
    {l:"BRF / HOA Fee",v:mFee,c:P.stone,icon:Building2},
    {l:"Home Insurance",v:mInsurance,c:P.berry,icon:Shield},
    {l:"Electricity",v:mElec,c:P.clay,icon:Sun},
    ...(mTaxDeduct ? [{l:"Tax Deduction (30%)",v:-Math.round(taxSave),c:P.pine,icon:BadgeCheck}] : []),
  ];

  return (
    <div className="shp-fadein" style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <Card>
        <SectionHead icon={Calculator} title="Mortgage Laboratory" sub="Full control over every variable — experiment with all scenarios" />
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:24 }}>
          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            <RangeSlider value={mPrice} onChange={v => set({mPrice:v})} min={1000000} max={5000000} step={50000} label="Property Price" suffix=" SEK" color={P.ink} />
            <RangeSlider value={mDown} onChange={v => set({mDown:v})} min={5} max={50} step={1} label="Down Payment" suffix="%" color={P.pine} />
            <div style={{ background:P.pineLight,borderRadius:10,padding:"12px 18px",textAlign:"center" }}>
              <span style={{ fontSize:14,color:P.pine,fontWeight:500 }}>Down payment: </span>
              <span style={{ fontSize:20,fontWeight:700,color:P.pine }}>{downAmt.toLocaleString()} SEK</span>
            </div>
            <RangeSlider value={mRate} onChange={v => set({mRate:v})} min={1} max={7} step={0.1} label="Interest Rate" suffix="%" color={P.clay} />
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
            <RangeSlider value={mAmort} onChange={v => set({mAmort:v})} min={0} max={5} step={0.5} label="Amortization" suffix="% / year" color={P.sea} />
            <RangeSlider value={mFee} onChange={v => set({mFee:v})} min={1000} max={8000} step={100} label="BRF / HOA Fee" suffix=" SEK" color={P.stone} />
            <RangeSlider value={mInsurance} onChange={v => set({mInsurance:v})} min={0} max={1000} step={50} label="Home Insurance" suffix=" SEK" color={P.berry} />
            <RangeSlider value={mElec} onChange={v => set({mElec:v})} min={0} max={2000} step={100} label="Electricity" suffix=" SEK" color={P.clay} />
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              <span style={{ fontSize:14,color:P.inkMuted,fontWeight:500 }}>Apply 30% tax deduction on interest</span>
              <Toggle on={mTaxDeduct} onChange={v => set({mTaxDeduct:v})} color={P.pine} />
            </div>
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize:16,fontWeight:600,color:P.inkMuted,textTransform:"uppercase",letterSpacing:0.8,marginBottom:20 }}>Monthly Cost Breakdown</div>
        {rows.map((r,i) => { const Icon=r.icon; return (
          <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid "+P.borderLight }}>
            <div style={{ display:"flex",alignItems:"center",gap:10,color:P.inkSoft,fontSize:16 }}><Icon size={18} color={r.c} strokeWidth={1.5} />{r.l}</div>
            <span style={{ fontWeight:700,color:r.c,fontSize:17 }}>{r.v<0?"−":""}{Math.abs(r.v).toLocaleString()} SEK</span>
          </div>
        ); })}
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 0 6px",borderTop:"2px solid "+P.pine,marginTop:8 }}>
          <span style={{ fontSize:18,fontWeight:600,color:P.ink }}>Net Monthly Housing Cost</span>
          <span style={{ fontSize:34,fontWeight:800,color:P.pine,letterSpacing:-0.8,fontFamily:"'Inter'" }}>{Math.round(total).toLocaleString()} <span style={{ fontSize:16,fontWeight:400 }}>SEK</span></span>
        </div>
      </Card>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:14 }}>
        {[{l:"Loan Amount",v:loan.toLocaleString(),c:P.ink},{l:"Debt-to-Income",v:dti+"x",c:Number(dti)>4.5?P.crimson:P.pine},{l:"Loan-to-Value",v:(100-mDown)+"%",c:(100-mDown)>70?P.clay:P.pine},{l:"Annual Amort",v:Math.round(monthlyAmort*12).toLocaleString(),c:P.sea}].map((m,i) => (
          <Card key={i} style={{ textAlign:"center",padding:20 }}>
            <div style={{ fontSize:12,color:P.inkFaint,textTransform:"uppercase",letterSpacing:0.8,fontWeight:600 }}>{m.l}</div>
            <div style={{ fontSize:28,fontWeight:700,color:m.c,marginTop:6,fontFamily:"'Inter'" }}>{m.v}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PlanTab({ state }) {
  const net = (state.husbandOn?state.husbandSalary:0)+(state.wifeOn?state.wifeSalary:0)+1250;
  const allE = [state.rentOn&&state.rent,state.foodOn&&state.food,state.transportOn&&state.transport,state.utilitiesOn&&state.utilities,state.insuranceOn&&state.insurance,state.babyOn&&state.baby,state.clothingOn&&state.clothing,state.gymOn&&state.gym,state.miscOn&&state.misc,state.indiaOn&&state.india].filter(Boolean);
  const tE = allE.reduce((s,v)=>s+v,0); const sav=net-tE; const mo=state.savingsMonths;
  const tS=sav*mo; const tD=state.mPrice*(state.mDown/100); const buf=40000; const needed=tD+buf;
  const moN=sav>0?Math.ceil(needed/sav):Infinity; const maxS=sav*mo;
  const phases = [];
  if(mo>=1) phases.push({title:"Foundation",sub:"Establish financial discipline",range:"Month 1–3",color:P.pine,icon:Target,tasks:["Open a joint high-interest savings account (SBAB or Avanza)","Automate monthly transfers on payday","Target: "+sav.toLocaleString()+" SEK/month in savings","Check UC credit report — clear any defaults","Register at Försäkringskassan for pregnancy benefits","Begin researching BRF finances in target areas","Milestone: ~"+(sav*3).toLocaleString()+" SEK saved"]});
  if(mo>=6) phases.push({title:"Research & Growth",sub:"Active market engagement",range:"Month 4–"+Math.min(mo,9),color:P.sea,icon:Eye,tasks:["Monitor Hemnet.se daily — track price movements","Attend 5+ open viewings (visningar)","Consult 3 banks for pre-approval (lånelöfte)","Focus on wife's career: target permanent contract","Learn to evaluate BRF annual reports","Milestone: ~"+(sav*Math.min(mo,9)).toLocaleString()+" SEK accumulated"]});
  if(mo>=10) phases.push({title:"Execution",sub:"Secure your home",range:"Month "+Math.min(mo,10)+"–"+mo,color:P.clay,icon:Home,tasks:["Required: "+needed.toLocaleString()+" SEK ("+tD.toLocaleString()+" down + "+buf.toLocaleString()+" buffer)","Finalize lånelöfte from chosen bank","Narrow to 2–3 target areas and bid actively","April 2026 rules apply: 10% down payment","Sign köpeavtal, finalize mortgage, move in","Projected savings: "+tS.toLocaleString()+" SEK"]});

  return (
    <div className="shp-fadein" style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <Card>
        <SectionHead icon={ClipboardList} title="Action Plan" sub={"Dynamically generated — "+sav.toLocaleString()+" SEK/month over "+mo+" months"} />
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:14 }}>
          {[{l:"Monthly Savings",v:sav.toLocaleString(),c:P.pine},{l:"Duration",v:mo+" months",c:P.sea},{l:"Total Projected",v:tS.toLocaleString(),c:P.ink},{l:"Months to Target",v:moN===Infinity?"—":""+moN,c:moN<=mo?P.pine:P.crimson}].map((m,i) => (
            <div key={i} style={{ background:P.surfaceAlt,borderRadius:10,padding:"16px 20px",textAlign:"center" }}>
              <div style={{ fontSize:12,color:P.inkFaint,textTransform:"uppercase",letterSpacing:0.8,fontWeight:600 }}>{m.l}</div>
              <div style={{ fontSize:26,fontWeight:700,color:m.c,marginTop:4,fontFamily:"'Inter'" }}>{m.v}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div style={{ fontSize:16,fontWeight:600,color:P.inkMuted,textTransform:"uppercase",letterSpacing:0.8,marginBottom:20,display:"flex",alignItems:"center",gap:10 }}><BarChart3 size={18} strokeWidth={1.8} />Savings Accumulation</div>
        <div style={{ position:"relative",height:260,paddingLeft:56,paddingBottom:32 }}>
          {[0,0.25,0.5,0.75,1].map((pct,i) => (
            <div key={i} style={{ position:"absolute",left:0,bottom:32+pct*224,display:"flex",alignItems:"center",width:"100%" }}>
              <span style={{ fontSize:12,color:P.inkFaint,width:52,textAlign:"right",paddingRight:8 }}>{Math.round((maxS*pct)/1000)}K</span>
              <div style={{ flex:1,height:1,background:P.borderLight }} />
            </div>
          ))}
          {maxS>0&&needed<=maxS*1.2&&(<div style={{ position:"absolute",left:56,right:0,bottom:32+Math.min(needed/maxS,1)*224,height:1,borderTop:"2px dashed "+P.crimson+"55" }}><span style={{ position:"absolute",right:0,top:-18,fontSize:12,color:P.crimson,fontWeight:600 }}>Target: {needed.toLocaleString()}</span></div>)}
          <div style={{ display:"flex",alignItems:"flex-end",height:224,gap:mo>24?1:mo>12?2:3,marginLeft:56 }}>
            {Array.from({length:mo},(_,i)=>i+1).map(m => { const val=sav*m; const h=maxS>0?(val/maxS)*224:0; const hit=val>=needed; return <div key={m} style={{ flex:1,height:Math.max(h,2),borderRadius:"4px 4px 0 0",minWidth:3,background:hit?P.pine:P.sea,opacity:0.85,transition:"height 0.4s" }} title={"Month "+m+": "+val.toLocaleString()+" SEK"} />; })}
          </div>
        </div>
      </Card>
      {phases.map((ph,i) => { const Icon=ph.icon; return (
        <Card key={i} style={{ borderLeft:"4px solid "+ph.color }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18 }}>
            <div style={{ display:"flex",alignItems:"center",gap:12 }}>
              <div style={{ width:40,height:40,borderRadius:10,background:ph.color+"15",display:"flex",alignItems:"center",justifyContent:"center" }}><Icon size={20} color={ph.color} strokeWidth={1.8} /></div>
              <div><h3 style={{ fontSize:22,fontWeight:700,color:P.ink,margin:0 }}>{ph.title}</h3><div style={{ fontSize:14,color:P.inkMuted }}>{ph.sub}</div></div>
            </div>
            <Pill color={ph.color}>{ph.range}</Pill>
          </div>
          {ph.tasks.map((t,j) => (
            <div key={j} style={{ display:"flex",alignItems:"flex-start",gap:12,marginBottom:10,fontSize:15,color:P.inkSoft,lineHeight:1.65 }}>
              <div style={{ width:24,height:24,minWidth:24,borderRadius:8,border:"1.5px solid "+ph.color+"40",display:"flex",alignItems:"center",justifyContent:"center",marginTop:2 }}><CircleDot size={12} color={ph.color} /></div>
              {t}
            </div>
          ))}
        </Card>
      ); })}
    </div>
  );
}

function CompareTab() {
  const dims = [
    {dim:"Financial Cost",icon:DollarSign,city:{s:3,d:"2.0–2.8M for 3 rooms. No car cost. ~10K/month housing."},sub:{s:5,d:"1.5–2.2M for 3 rooms. Need car (~100K + 3.5K/mo). ~8K housing."},truth:"Suburb saves ~400K on purchase but car ownership costs ~50K/year. Over 5 years, city often wins financially."},
    {dim:"Space & Living Area",icon:Home,city:{s:2,d:"65–75 m² typical. Compact living, less storage."},sub:{s:5,d:"80–100+ m² common. Garden possible. Garage and storage."},truth:"Suburbs offer 20–30% more living area for the same budget. Townhouses become a realistic option."},
    {dim:"Daily Commute",icon:Train,city:{s:4,d:"20–35 min metro. High reliability."},sub:{s:2,d:"30–55 min train + bus. Car adds parking costs in city."},truth:"At 3 office days/week, the difference is 3–5 hours weekly. Metro is more reliable than pendeltåg."},
    {dim:"Family & Children",icon:Baby,city:{s:3,d:"Daycare available but queues. Indoor activities."},sub:{s:5,d:"Shorter queues. Large yards. Nature play. Safer streets."},truth:"Swedish förskola is excellent everywhere. Suburbs offer more outdoor freedom for children."},
    {dim:"Swedish Integration",icon:Users,city:{s:3,d:"Mixed demographics in affordable zones."},sub:{s:5,d:"Most suburbs are 70–90% Swedish. Integration through community."},truth:"Integration happens through neighbours, school, sports clubs, and workplace. Suburbs offer more organic community bonds."},
    {dim:"Nature & Environment",icon:TreePine,city:{s:3,d:"Parks, some lakes. Limited gardens."},sub:{s:5,d:"Forests, lakes, archipelago. Own garden possible."},truth:"Sweden's greatest asset is nature. Suburbs unlock allemansrätten from your doorstep."},
    {dim:"Daily Wellbeing",icon:Heart,city:{s:4,d:"Convenience, restaurants, culture. Less isolation."},sub:{s:4,d:"Peace, quiet, space. Can feel isolating in dark winters."},truth:"Deeply personal. Swedish winters are long — city proximity to activities helps combat seasonal low mood."},
    {dim:"Safety & Security",icon:Shield,city:{s:3,d:"Varies by area. Some affordable zones have higher crime."},sub:{s:5,d:"Very low crime. Children play outside independently."},truth:"Some affordable city areas have elevated crime. Suburbs like Salem and Täby rank among Sweden's safest."},
    {dim:"Future Flexibility",icon:ArrowUpRight,city:{s:4,d:"Fast resale (2–4 weeks). Strong rental demand."},sub:{s:3,d:"Slower resale (4–8 weeks). Larger homes harder to exit."},truth:"If plans might change, city apartments offer significantly more liquidity and flexibility."},
    {dim:"Social & Cultural Life",icon:Flower2,city:{s:5,d:"Diverse dining, events, museums. International community."},sub:{s:2,d:"Quiet evenings. Community-based social life."},truth:"With a newborn, social life centres around parent groups regardless. City access for date nights matters."},
  ];
  const cityT = dims.reduce((s,d)=>s+d.city.s,0);
  const subT = dims.reduce((s,d)=>s+d.sub.s,0);

  return (
    <div className="shp-fadein" style={{ display:"flex",flexDirection:"column",gap:18 }}>
      <SectionHead icon={Scale} title="Life Comparison" sub="Beyond finances — every dimension that affects your family's wellbeing" />
      <Card style={{ background:"linear-gradient(135deg, "+P.seaLight+", "+P.pineLight+")" }}>
        <div style={{ textAlign:"center",marginBottom:10 }}><div style={{ fontSize:13,color:P.inkMuted,textTransform:"uppercase",letterSpacing:1,fontWeight:600 }}>Composite Score (out of {dims.length*5})</div></div>
        <div style={{ display:"flex",justifyContent:"center",gap:56,alignItems:"center",flexWrap:"wrap" }}>
          <div style={{ textAlign:"center" }}><div style={{ fontSize:52,fontWeight:800,color:P.sea,fontFamily:"'Inter'",letterSpacing:-1.5 }}>{cityT}</div><div style={{ fontSize:15,fontWeight:600,color:P.sea,display:"flex",alignItems:"center",gap:5,justifyContent:"center" }}><Train size={16} />City Metro</div></div>
          <div style={{ fontSize:18,color:P.inkFaint,fontStyle:"italic" }}>vs</div>
          <div style={{ textAlign:"center" }}><div style={{ fontSize:52,fontWeight:800,color:P.pine,fontFamily:"'Inter'",letterSpacing:-1.5 }}>{subT}</div><div style={{ fontSize:15,fontWeight:600,color:P.pine,display:"flex",alignItems:"center",gap:5,justifyContent:"center" }}><TreePine size={16} />Suburban</div></div>
        </div>
        <div style={{ textAlign:"center",marginTop:12,fontSize:14,color:P.inkMuted,fontStyle:"italic" }}>Scores reflect general tendencies — your priorities may shift the balance</div>
      </Card>
      {dims.map((d,i) => { const Icon=d.icon; return (
        <Card key={i}>
          <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:16 }}><Icon size={22} color={P.ink} strokeWidth={1.5} /><h3 style={{ fontSize:22,fontWeight:700,color:P.ink,margin:0 }}>{d.dim}</h3></div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:16 }}>
            <div style={{ background:P.seaLight,borderRadius:12,padding:"18px 20px" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}><span style={{ fontSize:14,fontWeight:700,color:P.sea }}>City Metro</span><span style={{ fontSize:20,fontWeight:700,color:P.sea }}>{d.city.s}/5</span></div>
              <ProgressBar value={d.city.s} max={5} color={P.sea} h={6} />
              <p style={{ fontSize:14,color:P.inkSoft,marginTop:10,lineHeight:1.6,margin:"10px 0 0" }}>{d.city.d}</p>
            </div>
            <div style={{ background:P.pineLight,borderRadius:12,padding:"18px 20px" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}><span style={{ fontSize:14,fontWeight:700,color:P.pine }}>Suburban</span><span style={{ fontSize:20,fontWeight:700,color:P.pine }}>{d.sub.s}/5</span></div>
              <ProgressBar value={d.sub.s} max={5} color={P.pine} h={6} />
              <p style={{ fontSize:14,color:P.inkSoft,marginTop:10,lineHeight:1.6,margin:"10px 0 0" }}>{d.sub.d}</p>
            </div>
          </div>
          <div style={{ background:P.goldLight,borderRadius:10,padding:"14px 18px",fontSize:14,color:"#78600F",lineHeight:1.7,borderLeft:"3px solid "+P.gold }}>
            <Scale size={15} strokeWidth={2} style={{ verticalAlign:"middle",marginRight:8,marginTop:-1 }} />{d.truth}
          </div>
        </Card>
      ); })}
      <Card style={{ background:P.surfaceWarm,borderLeft:"4px solid "+P.pine }}>
        <h3 style={{ fontSize:24,fontWeight:700,color:P.ink,margin:"0 0 14px" }}>An Honest Perspective</h3>
        <p style={{ fontSize:15,color:P.inkSoft,lineHeight:1.8,margin:"0 0 18px" }}>There is no universally correct answer. Consider your specific circumstances:</p>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16 }}>
          <div style={{ background:P.seaLight,borderRadius:12,padding:20 }}>
            <div style={{ fontSize:16,fontWeight:600,color:P.sea,marginBottom:10,display:"flex",alignItems:"center",gap:8 }}><Train size={18} />Choose City If</div>
            <div style={{ fontSize:14,color:P.inkSoft,lineHeight:1.75 }}>Both commuting 3 days/week. Baby coming — metro + stroller is simpler. You value convenience and spontaneous social access. You want faster resale flexibility.</div>
          </div>
          <div style={{ background:P.pineLight,borderRadius:12,padding:20 }}>
            <div style={{ fontSize:16,fontWeight:600,color:P.pine,marginBottom:10,display:"flex",alignItems:"center",gap:8 }}><TreePine size={18} />Choose Suburb If</div>
            <div style={{ fontSize:14,color:P.inkSoft,lineHeight:1.75 }}>You deeply want Swedish integration through community. Space for a growing family is top priority. You are comfortable with car and longer commute. Nature as daily life.</div>
          </div>
        </div>
        <div style={{ background:P.goldLight,borderRadius:12,padding:20,marginTop:16 }}>
          <div style={{ fontSize:16,fontWeight:600,color:P.gold,marginBottom:10,display:"flex",alignItems:"center",gap:8 }}><Sparkles size={18} />The Middle Path</div>
          <div style={{ fontSize:14,color:P.inkSoft,lineHeight:1.75 }}>Areas like Helenelund, Barkarby, and Älvsjö offer the best of both — suburban character with fast transit, Swedish-majority demographics, reasonable prices, 12–22 min pendeltåg, close to Kista and Solna.</div>
        </div>
      </Card>
    </div>
  );
}

const TABS = [
  { id:"budget",label:"Budget Planner",icon:Wallet },
  { id:"areas",label:"Area Explorer",icon:MapPin },
  { id:"mortgage",label:"Mortgage Lab",icon:Landmark },
  { id:"plan",label:"Action Plan",icon:ClipboardList },
  { id:"compare",label:"Life Compare",icon:ArrowLeftRight },
];

export default function App() {
  const [tab, setTab] = useState("budget");
  const [state, _set] = useState({
    husbandOn:true,wifeOn:true,husbandSalary:50000,wifeSalary:23000,
    rentOn:true,rent:13000,foodOn:true,food:7000,transportOn:true,transport:2200,
    utilitiesOn:true,utilities:1500,insuranceOn:true,insurance:800,
    babyOn:true,baby:3000,miscOn:true,misc:3000,indiaOn:true,india:8000,
    clothingOn:true,clothing:1500,gymOn:false,gym:800,savingsMonths:18,
    mPrice:2200000,mDown:10,mRate:2.7,mAmort:2,mFee:3800,mTaxDeduct:true,mInsurance:300,mElec:500,
  });
  const set = u => _set(p => ({...p,...u}));

  return (
    <div className="shp" style={{ minHeight:"100vh",background:P.bg }}>
      <GlobalStyles />
      <header style={{ background:P.surface,borderBottom:"1px solid "+P.border,padding:"24px 28px" }}>
        <div style={{ maxWidth:1080,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"center",gap:16 }}>
            <div style={{ width:48,height:48,borderRadius:12,background:P.pine,display:"flex",alignItems:"center",justifyContent:"center" }}><Home size={24} color="white" strokeWidth={1.8} /></div>
            <div><h1 style={{ fontSize:28,fontWeight:800,color:P.ink,margin:0,letterSpacing:-0.8 }}>Bostad <span style={{ fontWeight:400,color:P.inkSoft }}>Stockholm</span></h1><p style={{ fontSize:13,color:P.inkMuted,margin:"3px 0 0",letterSpacing:0.2,fontWeight:400 }}>Housing research & financial planning dashboard</p></div>
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:6,background:P.pineLight,padding:"6px 16px",borderRadius:8 }}>
            <div style={{ width:9,height:9,borderRadius:5,background:P.pine }} />
            <span style={{ fontSize:13,color:P.pine,fontWeight:600 }}>April 2026 rules active</span>
          </div>
        </div>
      </header>
      <nav style={{ background:P.surface,borderBottom:"1px solid "+P.border,position:"sticky",top:0,zIndex:20,overflowX:"auto" }}>
        <div style={{ maxWidth:1080,margin:"0 auto",display:"flex",padding:"0 28px",gap:0,minWidth:"max-content" }}>
          {TABS.map(t => { const Icon=t.icon; const active=tab===t.id; return (
            <button key={t.id} className="shp-tab" data-active={active} onClick={() => setTab(t.id)} style={{ display:"flex",alignItems:"center",gap:8,padding:"16px 22px",fontSize:15,fontWeight:active?600:400,cursor:"pointer",color:active?P.pine:P.inkMuted,background:"none",border:"none",whiteSpace:"nowrap",letterSpacing:0.1,transition:"color 0.2s" }}>
              <Icon size={18} strokeWidth={active?2:1.5} />{t.label}
            </button>
          ); })}
        </div>
      </nav>
      <main style={{ maxWidth:1080,margin:"0 auto",padding:"28px 28px 72px" }}>
        {tab==="budget"&&<BudgetTab state={state} set={set} />}
        {tab==="areas"&&<AreasTab />}
        {tab==="mortgage"&&<MortgageTab state={state} set={set} />}
        {tab==="plan"&&<PlanTab state={state} />}
        {tab==="compare"&&<CompareTab />}
      </main>
      <footer style={{ textAlign:"center",padding:"24px 0 40px",borderTop:"1px solid "+P.border }}>
        <p style={{ fontSize:13,color:P.inkFaint,margin:0,letterSpacing:0.3 }}>Bostad Stockholm · Data sourced from Svensk Mäklarstatistik, Hemnet & Försäkringskassan · Updated April 2026</p>
      </footer>
    </div>
  );
}
