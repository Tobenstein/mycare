import svgPaths from "./svg-wz5zghw41d";
import imgScreenshot1 from "figma:asset/efe98099a0aa97c1aa64e286bc82e633cc9aed22.png";
import { imgScreenshot } from "./svg-2mtgj";

function Device() {
  return (
    <div className="absolute contents inset-0" data-name="Device">
      <div className="absolute inset-[-0.17%_-0.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 217 443">
          <g id="POLYLINE 557">
            <path d={svgPaths.p283deb00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Mask() {
  return (
    <div className="absolute contents inset-[1.81%_3.72%_6.35%_3.72%]" data-name="Mask">
      <div className="absolute inset-[1.81%_3.72%_6.35%_3.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px] mask-size-[199px_405px] pointer-events-none" data-name="Screenshot" style={{ maskImage: `url('${imgScreenshot}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover size-full" src={imgScreenshot1} />
        <div aria-hidden="true" className="absolute border-[1.5px] border-black border-solid inset-[-0.75px]" />
      </div>
    </div>
  );
}

function Screen() {
  return (
    <div className="absolute contents inset-[1.81%_3.72%_6.35%_3.72%]" data-name="Screen">
      <Mask />
      <div className="absolute inset-[1.81%_3.72%_6.35%_3.72%]" data-name="Vector">
        <div className="absolute inset-[-0.19%_-0.38%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 201 407">
            <path d={svgPaths.p1fab5e00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Polyline4() {
  return (
    <div className="absolute inset-[3.35%_57.91%_93.99%_36.64%]" data-name="POLYLINE 570">
      <div className="absolute inset-[-6.4%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
          <g id="POLYLINE 570">
            <path d={svgPaths.p1bc85200} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Polyline3() {
  return (
    <div className="absolute inset-[2.27%_46.98%_96.15%_46.98%]" data-name="POLYLINE 564">
      <div className="absolute inset-[-10.72%_-5.77%_-10.71%_-5.77%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
          <g id="POLYLINE 564">
            <path d={svgPaths.pc2cff80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Polyline2() {
  return (
    <div className="absolute inset-[3.35%_36.7%_93.99%_57.85%]" data-name="POLYLINE 563">
      <div className="absolute inset-[-6.4%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
          <g id="POLYLINE 563">
            <path d={svgPaths.pbf2f600} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Polyline1() {
  return (
    <div className="absolute inset-[4.99%_44.65%_94.1%_44.65%]" data-name="POLYLINE 562">
      <div className="absolute inset-[-18.75%_-3.3%_-18.74%_-3.31%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 6">
          <g id="POLYLINE 562">
            <path d={svgPaths.p38bf3f00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="absolute contents inset-[2.27%_36.7%_93.99%_36.64%]" data-name="Top">
      <Polyline4 />
      <Polyline3 />
      <Polyline2 />
      <Polyline1 />
    </div>
  );
}

function Polyline() {
  return (
    <div className="absolute inset-[96.15%_35.35%_2.72%_35.35%]" data-name="POLYLINE 558">
      <div className="absolute inset-[-15%_-1.19%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65 7">
          <g id="POLYLINE 558">
            <path d={svgPaths.p2ea93200} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Bottom() {
  return (
    <div className="absolute contents inset-[96.15%_35.35%_2.72%_35.35%]" data-name="Bottom">
      <Polyline />
    </div>
  );
}

export default function Pixel3Xl() {
  return (
    <div className="relative size-full" data-name="Pixel 3 XL">
      <Device />
      <Screen />
      <Top />
      <Bottom />
    </div>
  );
}