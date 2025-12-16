import svgPaths from "./svg-q66tmtnaq6";
import React from 'react';
import imgImageWithFallback from "figma:asset/bfbed000a4d4d4acea3696a1828fc813fa0a5d18.png";
import imgBackground from "figma:asset/8425689e81b44059f94a4aaa64f1ed2a00da5af3.png";
import imgTumbnail from "figma:asset/af6a42138d1f35d2d99945a47542a7ec488247dc.png";
import imgTumbnail1 from "figma:asset/e73103b1cd54e8580f66afee0277f2a21f6e9b3c.png";
import imgTumbnail2 from "figma:asset/ed9eac696510fff448d5bf363dae4bb704b2ebb3.png";
import imgTumbnail3 from "figma:asset/9ac4d654ee85537738538bd90de152930216c47e.png";
import imgBackground1 from "figma:asset/d0b70ba0f7ffe9089f35c75f1dfdd91230eb5902.png";
import imgImageWithFallback1 from "figma:asset/d638ce30604a466bdaa3854b8bda9cfacbc66e7c.png";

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
    <div className="absolute bg-white box-border content-stretch flex h-[36px] items-center left-0 px-[20px] py-0 rounded-[26px] top-0 w-[169.7px]" data-name="Container">
      <Paragraph />
    </div>
  );
}

function Heading() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[577.2px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[577.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[58px] left-0 text-[48px] text-white top-0 w-[559px]">IP² — AI-Powered Unified Command Center</p>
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

function Button() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col h-[39.2px] items-start left-0 pb-0 pt-[9.6px] px-[20px] rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0 w-[155.338px]" data-name="Button">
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

function Button1() {
  return (
    <div className="absolute bg-black box-border content-stretch flex flex-col h-[39.2px] items-start left-[167.34px] pb-[1.6px] pt-[9.6px] px-[21.6px] rounded-[2.68435e+07px] top-0 w-[169.963px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.6px] border-solid border-white inset-0 pointer-events-none rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Paragraph3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute h-[39.2px] left-0 top-[258px] w-[577.2px]" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[297.2px] relative shrink-0 w-[577.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[297.2px] relative w-[577.2px]">
        <Container />
        <Container1 />
        <Container2 />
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

function Container10() {
  return (
    <div className="content-stretch flex h-[298px] items-end justify-between relative shrink-0 w-[1236px]" data-name="Container">
      <Container3 />
      <Container9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container10 />
    </div>
  );
}

function Background() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-end min-h-[800px] pb-[34px] pt-[420px] px-[34px] relative rounded-[40px] shrink-0 w-[1304px]" data-name="Background">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[40px] size-full" src={imgBackground} />
      <Container11 />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center justify-center left-[12px] px-[8px] py-[16px] right-[12px] top-[74px]" data-name="Main">
      <Background />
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

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">AI Intelligence</p>
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[208px]">Advanced ML models processing millions of transactions with real-time insights.</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[104px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[104px] items-start relative w-[217.2px]">
        <Heading2 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-0 pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-0 w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container12 />
      <Container13 />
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

function Container15() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon2 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">Visual Agent Builder</p>
      </div>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[184px]">No-code platform to design custom AI workflows and automation agents.</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[104px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[104px] items-start relative w-[217.2px]">
        <Heading4 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-[356px] pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-0 w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container15 />
      <Container16 />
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

function Container18() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon3 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">NLP Analytics</p>
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[214px]">Deep language understanding for multilingual query processing and sentiment analysis.</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[104px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[104px] items-start relative w-[217.2px]">
        <Heading5 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-[712px] pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-0 w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container18 />
      <Container19 />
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

function Container21() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon4 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">Fraud Detection</p>
      </div>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[217px]">AI-powered anomaly detection protecting financial transactions 24/7.</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[82px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[82px] items-start relative w-[217.2px]">
        <Heading6 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-[1068px] pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-0 w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container21 />
      <Container22 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d="M11 7.33333V3.66667H7.33333" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
          <path d={svgPaths.p3effb880} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
      </svg>
    </div>
  );
}

function Container24ML() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon5 />
      </div>
    </div>
  );
}

function Heading7ML() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">ML Notebook</p>
      </div>
    </div>
  );
}

function Paragraph9ML() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[217px]">Interactive environment for data scientists to build and test ML models.</p>
      </div>
    </div>
  );
}

function Container25ML() {
  return (
    <div className="h-[82px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[82px] items-start relative w-[217.2px]">
        <Heading7ML />
        <Paragraph9ML />
      </div>
    </div>
  );
}

function Container26ML() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-0 pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-[216px] w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container24ML />
      <Container25ML />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Icon">
          <path d={svgPaths.p48543f0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83333" />
        </g>
      </svg>
    </div>
  );
}

function Container27Complaint() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[22px]">
        <Icon6 />
      </div>
    </div>
  );
}

function Heading8Complaint() {
  return (
    <div className="h-[28px] relative shrink-0 w-[217.2px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[28px] relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[28px] left-0 text-[18px] text-black text-nowrap top-[-0.4px] whitespace-pre">Complaint Resolution</p>
      </div>
    </div>
  );
}

function Paragraph10Complaint() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[217.2px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[217.2px]">
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22px] left-0 text-[#4a5565] text-[16px] top-0 w-[217px]">Automated ticket routing and intelligent resolution tracking system.</p>
      </div>
    </div>
  );
}

function Container28Complaint() {
  return (
    <div className="h-[82px] relative shrink-0 w-[217.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[10px] h-[82px] items-start relative w-[217.2px]">
        <Heading8Complaint />
        <Paragraph10Complaint />
      </div>
    </div>
  );
}

function Container29Complaint() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[24px] h-[200px] items-start left-[356px] pb-[0.8px] pl-[24.8px] pr-[0.8px] pt-[24.8px] rounded-[24px] top-[216px] w-[340px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container27Complaint />
      <Container28Complaint />
    </div>
  );
}

function Section() {
  return (
    <div className="h-[416px] relative shrink-0 w-[1400px]" data-name="Section">
      <Container14 />
      <Container17 />
      <Container20 />
      <Container23 />
      <Container26ML />
      <Container29Complaint />
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center justify-center left-[12px] px-[8px] py-[16px] right-[12px] top-[1030px]" data-name="Section">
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
        <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[46px] left-[324.5px] text-[38px] text-black text-center text-nowrap top-[-0.2px] translate-x-[-50%] whitespace-pre">12 AI Modules Working Together</p>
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

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[14px] whitespace-pre">Mail Operations</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[4px] isolate items-center justify-center relative shrink-0" data-name="Container">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute bottom-[77.71%] box-border content-stretch flex gap-[267.95px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-0" data-name="Container">
      <Container28 />
    </div>
  );
}

function Container30() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white w-full">
        <p className="leading-[24px]">1.5M Daily Parcels</p>
      </div>
    </div>
  );
}

function BackgroundOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[2.5px] backdrop-filter bottom-0 box-border content-stretch flex gap-[10px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-[79.43%]" data-name="Background+OverlayBlur">
      <Container30 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <Tumbnail />
      <Container29 />
      <BackgroundOverlayBlur />
    </div>
  );
}

function ListitemLink() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col items-center justify-center left-0 max-w-[642px] overflow-clip p-[4px] right-[662px] rounded-[24px] top-0" data-name="Listitem → Link">
      <Container31 />
    </div>
  );
}

function Tumbnail1() {
  return (
    <div className="basis-0 grow h-[350px] max-w-[634px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Tumbnail">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
        <img alt="" className="absolute h-[144.9%] left-[-0.01%] max-w-none top-[-22.45%] w-[100.01%]" src={imgTumbnail1} />
      </div>
    </div>
  );
}

function Group1() {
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

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[22px]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg fill">
      <div className="overflow-clip relative shrink-0 size-[22px]" data-name="Component 2">
        <Group1 />
      </div>
    </div>
  );
}

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg1() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[22px] z-[2]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill1 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[14px] whitespace-pre">Banking Services</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[4px] isolate items-center justify-center relative shrink-0" data-name="Container">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg1 />
      <Container32 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute bottom-[77.71%] box-border content-stretch flex gap-[265.64px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-0" data-name="Container">
      <Container33 />
    </div>
  );
}

function Container35() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white w-full">
        <p className="leading-[24px]">{`₹2.4Cr Transactions/Day`}</p>
      </div>
    </div>
  );
}

function BackgroundOverlayBlur1() {
  return (
    <div className="absolute backdrop-blur-[2.5px] backdrop-filter bottom-0 box-border content-stretch flex gap-[10px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-[79.43%]" data-name="Background+OverlayBlur">
      <Container35 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <Tumbnail1 />
      <Container34 />
      <BackgroundOverlayBlur1 />
    </div>
  );
}

function ListitemLink1() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col items-center justify-center left-[662px] max-w-[642px] overflow-clip p-[4px] right-0 rounded-[24px] top-0" data-name="Listitem → Link">
      <Container36 />
    </div>
  );
}

function Tumbnail2() {
  return (
    <div className="basis-0 grow h-[350px] max-w-[634px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Tumbnail">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
        <img alt="" className="absolute h-[226.43%] left-0 max-w-none top-[-63.21%] w-full" src={imgTumbnail2} />
      </div>
    </div>
  );
}

function Group2() {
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

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[22px]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg fill">
      <div className="overflow-clip relative shrink-0 size-[22px]" data-name="Component 2">
        <Group2 />
      </div>
    </div>
  );
}

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg2() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[22px] z-[2]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill2 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[14px] whitespace-pre">Logistics & Fleet</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex gap-[4px] isolate items-center justify-center relative shrink-0" data-name="Container">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg2 />
      <Container37 />
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute bottom-[77.71%] box-border content-stretch flex gap-[276.53px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-0" data-name="Container">
      <Container38 />
    </div>
  );
}

function BackgroundOverlayBlur2() {
  return (
    <div className="absolute backdrop-blur-[2.5px] backdrop-filter bottom-0 box-border content-stretch flex gap-[10px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-[79.43%]" data-name="Background+OverlayBlur">
      <div className="basis-0 flex flex-col font-['Manrope:Regular',sans-serif] font-normal grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[16px] text-white">
        <p className="leading-[24px]">15K Vehicles Tracked</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <Tumbnail2 />
      <Container39 />
      <BackgroundOverlayBlur2 />
    </div>
  );
}

function ListitemLink2() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col items-center justify-center left-0 max-w-[642px] overflow-clip p-[4px] right-[662px] rounded-[24px] top-[378px]" data-name="Listitem → Link">
      <Container40 />
    </div>
  );
}

function Tumbnail3() {
  return (
    <div className="basis-0 grow h-[350px] max-w-[634px] min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Tumbnail">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
        <img alt="" className="absolute h-[113.66%] left-0 max-w-none top-[-6.83%] w-[100.01%]" src={imgTumbnail3} />
      </div>
    </div>
  );
}

function Group3() {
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

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative shrink-0 size-[22px]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg fill">
      <div className="overflow-clip relative shrink-0 size-[22px]" data-name="Component 2">
        <Group3 />
      </div>
    </div>
  );
}

function Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg3() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[22px] z-[2]" data-name="68c0f238ec1660243de7e8f4_mingcute--location-line.svg">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvgFill3 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 z-[1]" data-name="Container">
      <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[14px] whitespace-pre">Customer Service</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex gap-[4px] isolate items-center justify-center relative shrink-0" data-name="Container">
      <Component68C0F238Ec1660243De7E8F4MingcuteLocationLineSvg3 />
      <Container41 />
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute bottom-[77.71%] box-border content-stretch flex gap-[270.93px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-0" data-name="Container">
      <Container42 />
    </div>
  );
}

function Container44() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Manrope:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white w-full">
        <p className="leading-[24px]">67% Auto-Resolution</p>
      </div>
    </div>
  );
}

function BackgroundOverlayBlur3() {
  return (
    <div className="absolute backdrop-blur-[2.5px] backdrop-filter bottom-0 box-border content-stretch flex gap-[10px] items-center left-0 p-[24px] right-0 rounded-bl-[24px] rounded-br-[24px] top-[79.43%]" data-name="Background+OverlayBlur">
      <Container44 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[24px] shrink-0 w-full" data-name="Container">
      <Tumbnail3 />
      <Container43 />
      <BackgroundOverlayBlur3 />
    </div>
  );
}

function ListitemLink3() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col items-center justify-center left-[662px] max-w-[642px] overflow-clip p-[4px] right-0 rounded-[24px] top-[378px]" data-name="Listitem → Link">
      <Container45 />
    </div>
  );
}

function List() {
  return (
    <div className="h-[736px] relative shrink-0 w-full" data-name="List">
      <ListitemLink />
      <ListitemLink1 />
      <ListitemLink2 />
      <ListitemLink3 />
    </div>
  );
}

function Container46() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[40px] items-center justify-center max-w-[1320px] p-[8px] relative shrink-0 w-[1320px]" data-name="Container">
      <List />
    </div>
  );
}

function Section2() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[40px] items-center justify-center left-[12px] p-[8px] right-[12px] top-[1576px]" data-name="Section">
      <Container26 />
      <Container46 />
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

function Button2() {
  return (
    <div className="absolute bg-white h-[51.2px] left-0 rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0 w-[177.4px]" data-name="Button">
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[24px] left-[32px] text-[16px] text-black text-nowrap top-[13.4px] whitespace-pre">Get Started Now</p>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute h-[51.2px] left-[193.4px] rounded-[2.68435e+07px] top-0 w-[207.8px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.6px] border-solid border-white inset-0 pointer-events-none rounded-[2.68435e+07px]" />
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[24px] left-[33.6px] text-[16px] text-nowrap text-white top-[13.4px] whitespace-pre">Request Demo</p>
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[51.2px] relative shrink-0 w-[401.2px]" data-name="Container">
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container48 />
      <Container49 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-gradient-to-r bg-repeat bg-size-[1304px_1630px,auto] bg-top-left box-border content-stretch flex flex-col from-[#ffffff] items-center justify-center min-h-[420px] px-[34px] py-[93.5px] relative rounded-[40px] shrink-0 to-[#ffffff] w-[1304px]" data-name="Background" style={{ backgroundImage: `url('${imgBackground1}')` }}>
      <Container50 />
    </div>
  );
}

function Section3() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center justify-center left-1/2 px-[8px] py-[16px] top-[3018.96px] translate-x-[-50%] w-[1416px]" data-name="Section">
      <Background1 />
    </div>
  );
}

function Component68C0Fe6624508C7F0F8A163EC230208425Afdc760621F0C683C3F941Logo2028529SvgFill() {
  return (
    <div className="content-stretch flex flex-col h-[23.97px] items-center justify-center overflow-clip relative shrink-0 w-[70px]" data-name="68c0fe6624508c7f0f8a163e_c230208425afdc760621f0c683c3f941_Logo%20%285%29.svg fill">
      <div className="h-[23.982px] overflow-clip relative shrink-0 w-[70px]" data-name="Component 2">
        <div className="absolute inset-[16.62%_71.53%_16.72%_5.47%]" data-name="Vector">
          <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
              <path d={svgPaths.p36f43c70} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[31.35%_2.41%_28.92%_41.59%]" data-name="Vector">
          <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 10">
              <path d={svgPaths.p3c20d500} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component68C0Fe6624508C7F0F8A163EC230208425Afdc760621F0C683C3F941Logo2028529Svg() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[70px]" data-name="68c0fe6624508c7f0f8a163e_c230208425afdc760621f0c683c3f941_Logo%20%285%29.svg">
      <Component68C0Fe6624508C7F0F8A163EC230208425Afdc760621F0C683C3F941Logo2028529SvgFill />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-center justify-center max-w-[1200px] relative shrink-0" data-name="Link">
      <Component68C0Fe6624508C7F0F8A163EC230208425Afdc760621F0C683C3F941Logo2028529Svg />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="bg-[#343d41] box-border content-stretch flex items-center justify-center px-[24px] py-[9px] relative rounded-[99px] shrink-0" data-name="Component 1">
        <div className="flex flex-col font-['Manrope:Light',sans-serif] font-light justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-white">
          <p className="leading-[20px] whitespace-pre">Access Platform</p>
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex items-center justify-between max-w-[1200px] relative shrink-0 w-[1200px]" data-name="Container">
      <Link />
      <Container51 />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 px-0 py-[12px] right-0 top-0" data-name="Nav">
      <Container52 />
    </div>
  );
}

function ImageWithFallback1() {
  return (
    <div className="absolute h-[344.925px] left-0 opacity-30 top-0 w-[1296px]" data-name="ImageWithFallback">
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
    <div className="absolute content-stretch flex flex-col gap-[18.396px] h-[345px] items-center justify-center left-0 top-[-0.04px] w-[1296px]" data-name="Container">
      <Heading8 />
      <Paragraph10 />
    </div>
  );
}

function Section4() {
  return (
    <div className="absolute bg-black h-[344.925px] left-[72px] overflow-clip rounded-[27.594px] top-[2644.04px] w-[1296px]" data-name="Section">
      <ImageWithFallback1 />
      <Container53 />
    </div>
  );
}

function Banner() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center justify-center left-[12px] px-[8px] py-[16px] right-[12px] top-[24px]" data-name="Banner">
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
      <p className="basis-0 font-['Manrope:Regular',sans-serif] font-normal grow leading-[32.224px] min-h-px min-w-px relative shrink-0 text-[23.017px] text-white">India Post IP²</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[46.034px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] left-0 text-[#99a1af] text-[16.112px] top-0 w-[342.951px]">Powering India's postal and banking transformation with AI since 2024</p>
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

function Link1() {
  return (
    <div className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[113.631px]" data-name="Link">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-[#99a1af] text-[16.112px] text-nowrap whitespace-pre">Dashboard</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link1 />
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[126.147px]" data-name="Link">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-[#99a1af] text-[16.112px] text-nowrap whitespace-pre">AI Modules</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link2 />
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[126.147px]" data-name="Link">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-[#99a1af] text-[16.112px] text-nowrap whitespace-pre">Documentation</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link3 />
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute content-stretch flex h-[22.096px] items-start left-0 top-[2.76px] w-[113.631px]" data-name="Link">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-[#99a1af] text-[16.112px] text-nowrap whitespace-pre">Support</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[27.62px] relative shrink-0 w-full" data-name="List Item">
      <Link4 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[18.413px] h-[184.135px] items-start relative shrink-0 w-full" data-name="List">
      <Heading3 />
      <ListItem />
      <ListItem1 />
      <ListItem2 />
      <ListItem3 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex flex-col gap-0 h-[184.135px] items-start left-[493.828px] top-0 w-[183.516px]" data-name="Container">
      <List1 />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="content-stretch flex h-[22.096px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="font-['Manrope:Regular',sans-serif] font-normal leading-[23.017px] relative shrink-0 text-[#99a1af] text-[16.112px]">© 2024 India Post. All rights reserved.</p>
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

function Container57() {
  return (
    <div className="h-[236.226px] relative shrink-0 w-[1211.85px]" data-name="Container">
      <Container54 />
      <Container55 />
      <Container56 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-[12px] pb-[55.172px] pt-[27.586px] px-[8px] right-[12px] top-[3568.55px]" data-name="Footer">
      <Container57 />
    </div>
  );
}

export default function Component1440WDark() {
  return (
    <div className="relative size-full" data-name="1440w dark" style={{ backgroundImage: "linear-gradient(90deg, rgb(248, 248, 248) 0%, rgb(248, 248, 248) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Banner />
      <Main />
      <Section1 />
      <Section2 />
      <Section3 />
      <Nav />
      <Section4 />
      <Footer />
    </div>
  );
}
