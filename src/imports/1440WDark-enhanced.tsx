import svgPaths from "./svg-q66tmtnaq6";
import React from 'react';
import imgImageWithFallback from "../assets/bfbed000a4d4d4acea3696a1828fc813fa0a5d18.png";
import imgBackground from "../assets/8425689e81b44059f94a4aaa64f1ed2a00da5af3.png";
import imgTumbnail from "../assets/af6a42138d1f35d2d99945a47542a7ec488247dc.png";
import imgTumbnail1 from "../assets/e73103b1cd54e8580f66afee0277f2a21f6e9b3c.png";
import imgTumbnail2 from "../assets/ed9eac696510fff448d5bf363dae4bb704b2ebb3.png";
import imgTumbnail3 from "../assets/9ac4d654ee85537738538bd90de152930216c47e.png";
import imgBackground1 from "../assets/d0b70ba0f7ffe9089f35c75f1dfdd91230eb5902.png";
import imgImageWithFallback1 from "../assets/d638ce30604a466bdaa3854b8bda9cfacbc66e7c.png";
import { LayoutDashboard, Sparkles, Database, BarChart3, MessageSquare, BookOpen, FileText, Brain, Shield, Code, Settings, Lock, Cpu, Server, ShieldCheck } from 'lucide-react';

// Helper component for module cards
function ModuleCard({ icon: Icon, title, description, status, left, top, onNavigate }: { icon: any; title: string; description: string; status?: string; left: number; top: number; onNavigate?: (page: string) => void }) {
  const statusColors = {
    'Active': 'bg-orange-50 text-orange-700',
    'Live': 'bg-green-50 text-green-700',
    'Beta': 'bg-blue-50 text-blue-700'
  };
  
  // Map module titles to route names
  const getRouteForModule = (moduleTitle: string): string => {
    const routeMap: { [key: string]: string } = {
      'Dashboard': 'dashboard',
      'AI Agent Studio': 'agents',
      'Database Hub': 'database',
      'Analytics': 'analytics',
      'Complaints': 'complaints',
      'ML Notebook': 'mlnotebook',
      'Documents': 'documents',
      'RAG Console': 'rag',
      'Fraud Detection': 'fraud',
      'App Builder': 'appbuilder',
      'Governance': 'governance',
      'Settings': 'settings'
    };
    return routeMap[moduleTitle] || 'dashboard';
  };
  
  const handleClick = () => {
    const route = getRouteForModule(title);
    onNavigate?.(route);
  };
  
  return (
    <div 
      className="absolute bg-white box-border content-stretch flex flex-col gap-[16px] h-[160px] items-start pb-[16px] pl-[20px] pr-[16px] pt-[20px] rounded-[20px] w-[300px] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 hover:border-orange-200" 
      style={{ left: `${left}px`, top: `${top}px` }} 
      data-name="Module Card"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Navigate to ${title}`}
    >
      <div className="flex items-start justify-between w-full">
        <div className="flex items-center gap-[10px]">
          <div className="bg-gradient-to-br from-orange-600 to-orange-500 rounded-[8px] p-[6px] flex items-center justify-center shadow-sm">
            <Icon className="w-[16px] h-[16px] text-white" />
          </div>
          <div className="h-[24px] relative shrink-0">
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[24px] text-[16px] text-black whitespace-pre">{title}</p>
          </div>
        </div>
        {status && (
          <div className={`px-[8px] py-[2px] rounded-[12px] ${statusColors[status as keyof typeof statusColors] || 'bg-gray-50 text-gray-700'}`}>
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[16px] text-[11px] whitespace-pre">{status}</p>
          </div>
        )}
      </div>
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] text-[#4a5565] text-[14px] w-full">{description}</p>
    </div>
  );
}

// Helper component for tech stack items
function TechStackItem({ icon: Icon, title, items, left, top }: { icon: any; title: string; items: string[]; left: number; top: number }) {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[12px] h-auto items-start p-[24px] rounded-[20px] w-[400px] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200" style={{ left: `${left}px`, top: `${top}px` }} data-name="Tech Stack Item">
      <div className="flex items-center gap-[10px]">
        <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-[8px] p-[6px] flex items-center justify-center shadow-sm">
          <Icon className="w-[16px] h-[16px] text-white" />
        </div>
        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[24px] text-[16px] text-black whitespace-pre">{title}</p>
        <div className="ml-auto">
          <div className="bg-green-50 px-[8px] py-[2px] rounded-[12px]">
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[16px] text-[10px] text-green-700 whitespace-pre">Verified</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-[8px] w-full">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-[8px]">
            <div className="w-[4px] h-[4px] rounded-full bg-blue-600" />
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] text-[#4a5565] text-[14px]">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[20px] items-start relative w-full">
        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">Government of India</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[36px] items-center left-0 px-[20px] py-0 rounded-[26px] top-0 w-[169.7px] shadow-md border border-orange-200 hover:shadow-lg transition-shadow duration-300" data-name="Container">
      <Paragraph />
    </div>
  );
}

function Heading() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[577.2px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[577.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[50px] left-0 text-[42px] text-white top-0 w-[577px] drop-shadow-lg">IP² — AI-Powered Unified Command Center</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[66px] relative shrink-0 w-[460px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[66px] relative w-[460px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[18px] text-white top-[-0.6px] w-[450px]">Intelligent automation and real-time analytics transforming postal, banking, and logistics operations across India.</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[192px] items-start left-0 top-[51px] w-[577.2px]" data-name="Container">
      <Heading />
      <Paragraph1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">Access Dashboard</p>
    </div>
  );
}

function Button({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute bg-white box-border content-stretch flex flex-col h-[39.2px] items-start left-0 pb-0 pt-[9.6px] px-[20px] rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0 w-[155.338px] hover:bg-gray-50 hover:shadow-xl transition-all duration-300 ease-out cursor-pointer transform hover:scale-105 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2" 
      data-name="Button" 
      role="button" 
      tabIndex={0} 
      aria-label="Access Dashboard"
      onClick={() => onNavigate?.('dashboard')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('dashboard');
        }
      }}
    >
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">Explore AI Modules</p>
    </div>
  );
}

function Button1({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute bg-black box-border content-stretch flex flex-col h-[39.2px] items-start left-[167.34px] pb-[1.6px] pt-[9.6px] px-[21.6px] rounded-[2.68435e+07px] top-0 w-[169.963px] hover:bg-gray-900 transition-all duration-300 cursor-pointer transform hover:scale-105 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2" 
      data-name="Button" 
      role="button" 
      tabIndex={0} 
      aria-label="Explore AI Modules"
      onClick={() => onNavigate?.('agents')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('agents');
        }
      }}
    >
      <div aria-hidden="true" className="absolute border-[1.6px] border-solid border-white inset-0 pointer-events-none rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Paragraph3 />
    </div>
  );
}

function Container2({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="absolute h-[39.2px] left-0 top-[258px] w-[577.2px]" data-name="Container">
      <Button onNavigate={onNavigate} />
      <Button1 onNavigate={onNavigate} />
    </div>
  );
}

function Container3({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[297.2px] relative shrink-0 w-[577.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[297.2px] relative w-[577.2px]">
        <Container />
        <Container1 />
        <Container2 onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="absolute h-[290px] left-0 top-0 w-[442px]" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback} />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p26ddc800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p35ba4680} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[20px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[20px] items-start relative w-full">
        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">12 AI Modules</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[132.675px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[4px] h-[20px] items-center relative w-[132.675px]">
        <Icon />
        <Text />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-white h-[31.988px] relative rounded-[26px] shrink-0 w-[95.713px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[31.988px] relative w-[95.713px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[16px] left-[12px] text-[12px] text-black text-nowrap top-[7.2px] whitespace-pre">45K+ Users</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute box-border content-stretch flex h-[79.987px] items-center justify-between left-0 px-[24px] py-0 top-0 w-[442px]" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24px] relative shrink-0 w-[151.525px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24px] relative w-[151.525px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-nowrap text-white top-[-0.2px] whitespace-pre">2.4M Daily Ops</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[73.325px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[20px] items-start relative w-[73.325px]">
        <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">96% Efficiency</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute bg-gradient-to-t box-border content-stretch flex from-[rgba(0,0,0,0.6)] h-[72px] items-center justify-between left-0 px-[24px] py-0 to-[rgba(0,0,0,0)] top-[218px] w-[442px]" data-name="Container">
      <Paragraph4 />
      <Text1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[290px] overflow-clip relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <ImageWithFallback />
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-white h-[298px] relative rounded-[24px] shrink-0 w-[450px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[298px] items-start pb-0 pt-[4px] px-[4px] relative w-[450px]">
        <Container8 />
      </div>
    </div>
  );
}

function Container10({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex h-[298px] items-end justify-between relative shrink-0 w-[1236px]" data-name="Container">
      <Container3 onNavigate={onNavigate} />
      <Container9 />
    </div>
  );
}

function Container11({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container10 onNavigate={onNavigate} />
    </div>
  );
}

function Background({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-end min-h-[650px] pb-[34px] pt-[320px] px-[34px] relative rounded-[40px] shrink-0 w-[1304px]" data-name="Background">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[40px] size-full" src={imgBackground} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30 rounded-[40px] pointer-events-none" />
      <Container11 onNavigate={onNavigate} />
    </div>
  );
}

function Main({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="w-full box-border content-stretch flex flex-col items-center justify-center px-[20px] py-[24px]" data-name="Main">
      <Background onNavigate={onNavigate} />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d="M11 7.33333V3.66667H7.33333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p3effb880} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M1.83333 12.8333H3.66667" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M18.3333 12.8333H20.1667" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M13.75 11.9167V13.75" id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M8.25 11.9167V13.75" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon1 />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, left, top }: { icon: React.ReactNode; title: string; description: string; left: number; top: number }) {
  return (
    <div className="absolute bg-white box-border flex flex-col gap-[24px] h-[200px] items-start pb-[24px] pl-[24.8px] pr-[24px] pt-[24.8px] rounded-[24px] w-[340px] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-gray-100 hover:border-orange-200" style={{ left: `${left}px`, top: `${top}px` }} data-name="Container">
      <div className="relative shrink-0 size-[22px]">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
          {icon}
        </div>
      </div>
      <div className="flex flex-col gap-[10px] items-start relative flex-1 w-full overflow-hidden">
        <div className="relative shrink-0 w-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border relative w-full">
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[28px] text-[18px] text-black">{title}</p>
          </div>
        </div>
        <div className="relative flex-1 w-full overflow-hidden">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-full">
            <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[22px] text-[#4a5565] text-[16px] w-full">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d={svgPaths.p48543f0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M11 20.1667V11" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.pd5b7dc0} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p20afbe00} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
      </svg>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g clipPath="url(#clip0_1_404)" id="Icon">
          <path d={svgPaths.p1fca5080} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p2c535900} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M1.83333 4.58333H12.8333" id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M6.41667 1.83333H7.33333" id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p2ab2e340} id="Vector_5" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d="M12.8333 16.5H18.3333" id="Vector_6" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
        <defs>
          <clipPath id="clip0_1_404">
            <rect fill="white" height="22" width="22" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d={svgPaths.p21128200} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.pd2b4400} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
      </svg>
    </div>
  );
}

function Section() {
  return (
    <div className="h-[416px] relative shrink-0 w-[1400px]" data-name="Section">
      <FeatureCard 
        icon={<Icon1 />}
        title="AI Intelligence"
        description="Advanced ML models processing millions of transactions with real-time insights."
        left={0}
        top={0}
      />
      <FeatureCard 
        icon={<Icon2 />}
        title="Visual Agent Builder"
        description="No-code platform to design custom AI workflows and automation agents."
        left={356}
        top={0}
      />
      <FeatureCard 
        icon={<Icon3 />}
        title="NLP Analytics"
        description="Deep language understanding for multilingual query processing and sentiment analysis."
        left={712}
        top={0}
      />
      <FeatureCard 
        icon={<Icon4 />}
        title="Fraud Detection"
        description="AI-powered anomaly detection protecting financial transactions 24/7."
        left={1068}
        top={0}
      />
      <FeatureCard 
        icon={<Icon1 />}
        title="ML Notebook"
        description="Interactive environment for data scientists to build and test ML models."
        left={0}
        top={216}
      />
      <FeatureCard 
        icon={<Icon2 />}
        title="Complaint Resolution"
        description="Automated ticket routing and intelligent resolution tracking system."
        left={356}
        top={216}
      />
    </div>
  );
}

function Section1() {
  return (
    <div className="w-full box-border content-stretch flex flex-col items-center justify-center px-[20px] py-[48px]" data-name="Section">
      <Section />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex h-[19.2px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">Integrated Modules</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-black h-[40px] relative rounded-[26px] shrink-0 w-[154.825px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start pb-0 pt-[10.4px] px-[14px] relative w-[154.825px]">
        <Text2 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[46px] relative shrink-0 w-[648.413px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[46px] relative w-[648.413px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[46px] left-[324.5px] text-[38px] text-center text-nowrap top-[-0.2px] translate-x-[-50%] whitespace-pre bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent tracking-tight">12 AI Modules Working Together</p>
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[460px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[460px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-[230.28px] text-[#4a5565] text-[18px] text-center top-[-0.4px] translate-x-[-50%] w-[439px]">Seamlessly integrated platform covering every aspect of postal and banking operations.</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[648.413px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-full items-center relative w-[648.413px]">
        <Heading1 />
        <Paragraph9 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] h-[167px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

// 12 Modules Grid
function ModulesGrid({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[520px] relative shrink-0 w-[1240px]" data-name="Modules Grid">
      {/* Row 1 */}
      <ModuleCard 
        icon={LayoutDashboard}
        title="Dashboard" 
        description="Real-time overview of all operations and KPIs"
        status="Active"
        left={0} 
        top={0}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Sparkles}
        title="AI Agent Studio" 
        description="Build and deploy custom AI agents"
        status="Active"
        left={320} 
        top={0}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Database}
        title="Database Hub" 
        description="Centralized data management and queries"
        status="Active"
        left={640} 
        top={0}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={BarChart3}
        title="Analytics" 
        description="Advanced analytics and reporting tools"
        status="Active"
        left={960} 
        top={0}
        onNavigate={onNavigate}
      />
      
      {/* Row 2 */}
      <ModuleCard 
        icon={MessageSquare}
        title="Complaints" 
        description="AI-powered complaint management system"
        status="Active"
        left={0} 
        top={180}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={BookOpen}
        title="ML Notebook" 
        description="Jupyter-style ML experimentation"
        status="Active"
        left={320} 
        top={180}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={FileText}
        title="Documents" 
        description="Intelligent document processing"
        status="Active"
        left={640} 
        top={180}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Brain}
        title="RAG Console" 
        description="Retrieval-augmented generation engine"
        status="New"
        left={960} 
        top={180}
        onNavigate={onNavigate}
      />
      
      {/* Row 3 */}
      <ModuleCard 
        icon={Shield}
        title="Fraud Detection" 
        description="Real-time fraud monitoring and alerts"
        status="Active"
        left={0} 
        top={360}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Code}
        title="App Builder" 
        description="Low-code application development"
        status="Active"
        left={320} 
        top={360}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Lock}
        title="Governance" 
        description="Policy enforcement and compliance"
        status="Active"
        left={640} 
        top={360}
        onNavigate={onNavigate}
      />
      <ModuleCard 
        icon={Settings}
        title="Settings" 
        description="System configuration and preferences"
        left={960} 
        top={360}
        onNavigate={onNavigate}
      />
    </div>
  );
}

function Container46Modules({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[40px] items-center justify-center max-w-[1320px] p-[8px] relative shrink-0 w-[1320px]" data-name="Container">
      <ModulesGrid onNavigate={onNavigate} />
    </div>
  );
}

function Section1A({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="w-full box-border content-stretch flex flex-col gap-[40px] items-center justify-center px-[20px] py-[48px]" data-name="Section">
      <Container26 />
      <Container46Modules onNavigate={onNavigate} />
    </div>
  );
}

// Department Coverage Section
function Text3() {
  return (
    <div className="content-stretch flex h-[19.2px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">Department Coverage</p>
    </div>
  );
}

function Container24Dept() {
  return (
    <div className="bg-black h-[40px] relative rounded-[26px] shrink-0 w-[184.825px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start pb-0 pt-[10.4px] px-[14px] relative w-[184.825px]">
        <Text3 />
      </div>
    </div>
  );
}

function Heading1Dept() {
  return (
    <div className="h-[46px] relative shrink-0 w-[648.413px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[46px] relative w-[648.413px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[46px] left-[324.5px] text-[38px] text-center text-nowrap top-[-0.2px] translate-x-[-50%] whitespace-pre bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent tracking-tight">All Departments Connected</p>
      </div>
    </div>
  );
}

function Paragraph9Dept() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[460px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[460px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-[230.28px] text-[#4a5565] text-[18px] text-center top-[-0.4px] translate-x-[-50%] w-[439px]">Real-time metrics and performance tracking across all operational units.</p>
      </div>
    </div>
  );
}

function Container25Dept() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[648.413px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-full items-center relative w-[648.413px]">
        <Heading1Dept />
        <Paragraph9Dept />
      </div>
    </div>
  );
}

function Container26Dept() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] h-[167px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24Dept />
      <Container25Dept />
    </div>
  );
}

function Tumbnail() {
  return (
    <div className="basis-0 grow h-[350px] max-w-[634px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Tumbnail">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
        <img alt="" className="absolute h-[219.08%] left-[-0.01%] max-w-none top-[-59.54%] w-[100.02%]" src={imgTumbnail} />
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[8.33%_12.5%_0.78%_12.5%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 20">
        <g id="Group">
          <g id="Vector"></g>
          <path clipRule="evenodd" d={svgPaths.pc218b00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[22px]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg fill">
      <div className="overflow-clip relative shrink-0 size-[22px]" data-name="Component 2">
        <Group />
      </div>
    </div>
  );
}

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[22px] z-[2]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill />
    </div>
  );
}

function DepartmentCard({ title, metric, image, left, top, onNavigate }: { title: string; metric: string; image: string; left: number; top: number; onNavigate?: (page: string) => void }) {
  const categoryColors: { [key: string]: string } = {
    'Mail Operations': 'bg-orange-50',
    'Banking Services': 'bg-blue-50',
    'Logistics & Fleet': 'bg-green-50',
    'Customer Service': 'bg-purple-50',
    'Finance': 'bg-yellow-50',
    'HRMS': 'bg-pink-50'
  };
  
  // Map department titles to route names
  const getRouteForDepartment = (deptTitle: string): string => {
    const routeMap: { [key: string]: string } = {
      'Mail Operations': 'mail-sorting',
      'Banking Services': 'account-services',
      'Logistics & Fleet': 'fleet-management',
      'Customer Service': 'complaints',
      'Finance': 'revenue-collection',
      'HRMS': 'employee-onboarding'
    };
    return routeMap[deptTitle] || 'dashboard';
  };
  
  const handleClick = () => {
    const route = getRouteForDepartment(title);
    onNavigate?.(route);
  };
  
  return (
    <div 
      className={`absolute ${categoryColors[title] || 'bg-white'} box-border content-stretch flex flex-col items-center justify-center max-w-[420px] overflow-clip p-[4px] rounded-[24px] w-[420px] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-gray-100 hover:border-orange-300`} 
      style={{ left: `${left}px`, top: `${top}px` }}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Navigate to ${title}`}
    >
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full">
        <div className="basis-0 grow h-[350px] max-w-[634px] min-h-px min-w-px relative rounded-[24px] shrink-0">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
            <img alt="" className="absolute h-[219.08%] left-[-0.01%] max-w-none top-[-59.54%] w-[100.02%]" src={image} />
          </div>
        </div>
        <div className="absolute bottom-[77.71%] box-border content-stretch flex gap-[267.95px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-0">
          <div className="content-stretch flex gap-[4px] isolate items-center justify-center relative shrink-0">
            <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg />
            <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]">
              <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-nowrap text-white">
                <p className="leading-[14px] whitespace-pre">{title}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute backdrop-blur-[2.5px] backdrop-filter bottom-0 box-border content-stretch flex gap-[10px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-[79.43%]">
          <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0">
            <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white w-full">
              <p className="leading-[24px]">{metric}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function List({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[728px] relative shrink-0 w-full" data-name="List">
      <DepartmentCard title="Mail Operations" metric="1.5M Daily Parcels" image={imgTumbnail} left={0} top={0} onNavigate={onNavigate} />
      <DepartmentCard title="Banking Services" metric="₹2.4Cr Transactions/Day" image={imgTumbnail1} left={440} top={0} onNavigate={onNavigate} />
      <DepartmentCard title="Logistics & Fleet" metric="15K Vehicles Tracked" image={imgTumbnail2} left={880} top={0} onNavigate={onNavigate} />
      <DepartmentCard title="Customer Service" metric="67% Auto-Resolution" image={imgTumbnail3} left={0} top={364} onNavigate={onNavigate} />
      <DepartmentCard title="Finance" metric="₹45Cr Annual Savings" image={imgTumbnail} left={440} top={364} onNavigate={onNavigate} />
      <DepartmentCard title="HRMS" metric="2.5L+ Employees" image={imgTumbnail1} left={880} top={364} onNavigate={onNavigate} />
    </div>
  );
}

function Container46({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[40px] items-center justify-center max-w-[1320px] p-[8px] relative shrink-0 w-[1320px]" data-name="Container">
      <List onNavigate={onNavigate} />
    </div>
  );
}

function Section2({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="w-full box-border content-stretch flex flex-col gap-[40px] items-center justify-center px-[20px] py-[48px]" data-name="Section">
      <Container26Dept />
      <Container46 onNavigate={onNavigate} />
    </div>
  );
}

// Technology Stack Section
function Text4() {
  return (
    <div className="content-stretch flex h-[19.2px] items-start relative shrink-0 w-full" data-name="Text">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">Technology Stack</p>
    </div>
  );
}

function Container24Tech() {
  return (
    <div className="bg-black h-[40px] relative rounded-[26px] shrink-0 w-[154.825px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[40px] items-start pb-0 pt-[10.4px] px-[14px] relative w-[154.825px]">
        <Text4 />
      </div>
    </div>
  );
}

function Heading1Tech() {
  return (
    <div className="h-[46px] relative shrink-0 w-[648.413px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[46px] relative w-[648.413px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[46px] left-[324.5px] text-[38px] text-center text-nowrap top-[-0.2px] translate-x-[-50%] whitespace-pre bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-tight">Built on Cutting-Edge Technology</p>
      </div>
    </div>
  );
}

function Paragraph9Tech() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[460px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[460px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-[230.28px] text-[#4a5565] text-[18px] text-center top-[-0.4px] translate-x-[-50%] w-[439px]">Enterprise-grade infrastructure powering India's digital transformation.</p>
      </div>
    </div>
  );
}

function Container25Tech() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[648.413px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-full items-center relative w-[648.413px]">
        <Heading1Tech />
        <Paragraph9Tech />
      </div>
    </div>
  );
}

function Container26Tech() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] h-[167px] items-center relative shrink-0 w-full" data-name="Container">
      <Container24Tech />
      <Container25Tech />
    </div>
  );
}

function TechStackGrid() {
  return (
    <div className="h-[320px] relative shrink-0 w-[1240px]" data-name="Tech Stack Grid">
      <TechStackItem 
        icon={Cpu}
        title="AI/ML Capabilities"
        items={[
          "PyTorch & TensorFlow for deep learning",
          "Hugging Face transformers for NLP",
          "AutoML for model optimization",
          "GPU-accelerated training pipelines"
        ]}
        left={0}
        top={0}
      />
      <TechStackItem 
        icon={Server}
        title="Backend Infrastructure"
        items={[
          "Microservices architecture",
          "Redis for real-time caching",
          "PostgreSQL & MongoDB databases",
          "Kafka for event streaming"
        ]}
        left={420}
        top={0}
      />
      <TechStackItem 
        icon={ShieldCheck}
        title="Security & Compliance"
        items={[
          "End-to-end encryption (AES-256)",
          "Role-based access control",
          "Audit logging and monitoring",
          "CERT-In certified infrastructure"
        ]}
        left={840}
        top={0}
      />
    </div>
  );
}

function Container46Tech() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[40px] items-center justify-center max-w-[1320px] p-[8px] relative shrink-0 w-[1320px]" data-name="Container">
      <TechStackGrid />
    </div>
  );
}

function Section2A() {
  return (
    <div className="w-full box-border content-stretch flex flex-col gap-[40px] items-center justify-center px-[20px] py-[48px]" data-name="Section">
      <Container26Tech />
      <Container46Tech />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[800px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[32px] text-center text-nowrap text-white">
        <p className="leading-[40px] whitespace-pre">Enterprise-Grade Performance & Security</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[560px] relative shrink-0 w-[560px]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[18px] text-center text-white">
        <p className="leading-[22px]">Military-grade security • Real-time processing • Pan-India coverage • 99.9% uptime • 99.2% AI accuracy • ₹45Cr annual savings</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0" data-name="Container">
      <Heading7 />
      <Container47 />
    </div>
  );
}

function Button2({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="bg-white h-[51.2px] rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] w-[177.4px] cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 group flex items-center justify-center relative overflow-hidden" 
      data-name="Button"
      role="button"
      tabIndex={0}
      aria-label="Get Started Now"
      onClick={() => onNavigate?.('dashboard')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('dashboard');
        }
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[24px] text-[16px] text-black text-nowrap whitespace-pre group-hover:text-white transition-colors duration-300 relative z-10">Get Started Now</p>
    </div>
  );
}

function Container49({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="flex items-center justify-center relative shrink-0" data-name="Container">
      <Button2 onNavigate={onNavigate} />
    </div>
  );
}

function Container50({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container48 />
      <Container49 onNavigate={onNavigate} />
    </div>
  );
}

function Background1({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="bg-gradient-to-r bg-repeat bg-size-[1304px_1630px,auto] bg-top-left box-border content-stretch flex flex-col from-[#ffffff] items-center justify-center min-h-[420px] px-[34px] py-[93.5px] relative rounded-[40px] shrink-0 to-[#ffffff] w-[1304px]" data-name="Background" style={{ backgroundImage: `url('${imgBackground1}')` }}>
      <Container50 onNavigate={onNavigate} />
    </div>
  );
}

function Section3({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="w-full box-border content-stretch flex flex-col items-center justify-center px-[20px] py-[48px]" data-name="Section">
      <Background1 onNavigate={onNavigate} />
    </div>
  );
}

function IndiaPostLogo() {
  return (
    <div className="flex items-center gap-[8px]">
      {/* India Post Emblem */}
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="15" fill="#FF6B00" stroke="#FFD700" strokeWidth="2"/>
        <circle cx="16" cy="16" r="12" fill="#FFD700"/>
        <path d="M16 6L18.5 11.5L24.5 12.5L20.25 16.5L21.5 22.5L16 19.5L10.5 22.5L11.75 16.5L7.5 12.5L13.5 11.5L16 6Z" fill="#FF6B00"/>
        <circle cx="16" cy="16" r="3" fill="#FFD700"/>
      </svg>
      {/* Text Logo */}
      <div className="flex flex-col">
        <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[16px] text-[14px] text-black whitespace-nowrap">India Post</span>
        <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[12px] text-[10px] text-[#666] whitespace-nowrap">भारतीय डाक</span>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[1200px] relative shrink-0" data-name="Link">
      <IndiaPostLogo />
    </div>
  );
}

function Container51({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div 
        className="bg-[#343d41] box-border content-stretch flex items-center justify-center px-[24px] py-[9px] relative rounded-[99px] shrink-0 hover:bg-[#2a3236] transition-all duration-300 cursor-pointer transform hover:scale-105 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2" 
        data-name="Component 1" 
        role="button" 
        tabIndex={0} 
        aria-label="Access Platform"
        onClick={() => onNavigate?.('dashboard')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNavigate?.('dashboard');
          }
        }}
      >
        <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-white">
          <p className="leading-[20px] whitespace-pre">Access Platform</p>
        </div>
      </div>
    </div>
  );
}

function Container52({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex items-center justify-between max-w-[1200px] relative shrink-0 w-[1200px]" data-name="Container">
      <Link />
      <Container51 onNavigate={onNavigate} />
    </div>
  );
}

function Nav({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="sticky top-0 z-50 w-full box-border content-stretch flex items-center justify-center px-[20px] py-[12px] backdrop-blur-md bg-white/80 shadow-sm border-b border-gray-100" data-name="Nav">
      <Container52 onNavigate={onNavigate} />
    </div>
  );
}

function ImageWithFallback1() {
  return (
    <div className="absolute h-full left-0 opacity-30 top-0 w-full" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback1} />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[45.99px] relative shrink-0 w-[559.742px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[45.99px] relative w-[559.742px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[45.99px] left-[280px] text-[41.391px] text-center text-nowrap text-white top-[-0.92px] translate-x-[-50%] whitespace-pre">Empowering 45,000+ Users Nationwide</p>
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[64.386px] relative shrink-0 w-[689.851px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[64.386px] relative w-[689.851px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[32.193px] left-[344.94px] text-[22.995px] text-center text-white top-[-1.15px] translate-x-[-50%] w-[605.919px]">Trusted by postal workers, bankers, and administrators across all departments and circles.</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[18.396px] h-[345px] items-center justify-center left-0 top-0 w-full" data-name="Container">
      <Heading8 />
      <Paragraph10 />
    </div>
  );
}

function Section4() {
  return (
    <div className="w-full flex items-center justify-center px-[20px] py-[48px]">
      <div className="bg-black h-[344.925px] overflow-clip rounded-[27.594px] w-full max-w-[1296px] relative" data-name="Section">
        <ImageWithFallback1 />
        <Container53 />
      </div>
    </div>
  );
}

function Banner() {
  return (
    <div className="w-full box-border content-stretch flex flex-col items-center justify-center px-[20px] py-[12px]" data-name="Banner">
      <div className="bg-black box-border content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[99px] shrink-0">
        <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-white">
          <p className="leading-[20px] whitespace-pre">🚀 New: RAG Console & Advanced Analytics Now Live</p>
        </div>
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex h-[32.224px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="basis-0 font-['Manrope:Regular',sans-serif] font-normal grow leading-[32.224px] min-h-px min-w-px relative shrink-0 text-[23.017px] bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">India Post IP²</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[46.034px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] left-0 text-gray-400 text-[16.112px] top-0 w-[342.951px]">Powering India's postal and banking transformation with AI since 2024</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[18.413px] h-[184.135px] items-start left-0 top-0 w-[371.031px]" data-name="Container">
      <Heading9 />
      <Paragraph11 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[27.62px] left-0 text-[18.413px] text-nowrap text-white top-[-0.23px] whitespace-pre">Quick Links</p>
    </div>
  );
}

function Link1({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[113.631px] cursor-pointer hover:text-orange-400 transition-colors duration-300" 
      data-name="Link"
      onClick={() => onNavigate?.('dashboard')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('dashboard');
        }
      }}
      role="link"
      tabIndex={0}
      aria-label="Navigate to Dashboard"
    >
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-gray-400 text-[16.112px] text-nowrap whitespace-pre">Dashboard</p>
    </div>
  );
}

function ListItem({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link1 onNavigate={onNavigate} />
    </div>
  );
}

function Link2({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[126.147px] cursor-pointer hover:text-orange-400 transition-colors duration-300" 
      data-name="Link"
      onClick={() => onNavigate?.('agents')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('agents');
        }
      }}
      role="link"
      tabIndex={0}
      aria-label="Navigate to AI Modules"
    >
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-gray-400 text-[16.112px] text-nowrap whitespace-pre">AI Modules</p>
    </div>
  );
}

function ListItem1({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link2 onNavigate={onNavigate} />
    </div>
  );
}

function Link3({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[126.147px] cursor-pointer hover:text-orange-400 transition-colors duration-300" 
      data-name="Link"
      onClick={() => onNavigate?.('dashboard')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('dashboard');
        }
      }}
      role="link"
      tabIndex={0}
      aria-label="Navigate to Documentation"
    >
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-gray-400 text-[16.112px] text-nowrap whitespace-pre">Documentation</p>
    </div>
  );
}

function ListItem2({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link3 onNavigate={onNavigate} />
    </div>
  );
}

function Link4({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div 
      className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[113.631px] cursor-pointer hover:text-orange-400 transition-colors duration-300" 
      data-name="Link"
      onClick={() => onNavigate?.('complaints')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate?.('complaints');
        }
      }}
      role="link"
      tabIndex={0}
      aria-label="Navigate to Support"
    >
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-gray-400 text-[16.112px] text-nowrap whitespace-pre">Support</p>
    </div>
  );
}

function ListItem3({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link4 onNavigate={onNavigate} />
    </div>
  );
}

function List1({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[18.413px] h-[184.135px] items-start relative shrink-0 w-full" data-name="List">
      <Heading3 />
      <ListItem onNavigate={onNavigate} />
      <ListItem1 onNavigate={onNavigate} />
      <ListItem2 onNavigate={onNavigate} />
      <ListItem3 onNavigate={onNavigate} />
    </div>
  );
}

function Container55({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-0 h-[184.135px] items-start left-[493.828px] top-0 w-[183.516px]" data-name="Container">
      <List1 onNavigate={onNavigate} />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[22.096px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-gray-500 text-[16.112px]">© 2024 India Post. All rights reserved.</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex gap-0 h-[22.096px] items-start left-0 top-[214.13px] w-[1211.85px]" data-name="Container">
      <Paragraph12 />
    </div>
  );
}

function Container57({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="h-[236.226px] relative shrink-0 w-[1211.85px]" data-name="Container">
      <Container54 />
      <Container55 onNavigate={onNavigate} />
      <Container56 />
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="w-full box-border content-stretch flex items-center justify-center px-[20px] pb-[48px] pt-[48px] bg-black border-t-2 border-orange-600 relative" data-name="Footer">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
      <Container57 onNavigate={onNavigate} />
    </div>
  );
}

export default function Component1440WDark({ onNavigate }: { onNavigate?: (page: string) => void }) {
  return (
    <div className="relative w-full flex flex-col scroll-smooth" data-name="1440w dark" style={{ 
      backgroundImage: "radial-gradient(circle, rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgb(248, 248, 248) 0%, rgb(248, 248, 248) 100%)",
      backgroundSize: "20px 20px, 100% 100%"
    }}>
      <Nav onNavigate={onNavigate} />
      <Main onNavigate={onNavigate} />
      <Section1 />
      <Section1A onNavigate={onNavigate} />
      <Section2 onNavigate={onNavigate} />
      <Section2A />
      <Section3 onNavigate={onNavigate} />
      <Section4 />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
