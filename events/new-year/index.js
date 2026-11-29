"use strict";(()=>{var f=Object.freeze({id:"new-year",schedule:Object.freeze({startMonth:12,startDay:30,endMonth:1,endDay:7}),labels:Object.freeze({name:Object.freeze({vi:"N\u0103m m\u1EDBi \u0110inh M\xF9i",en:"New Year \xB7 \u0110inh M\xF9i"}),greeting:Object.freeze({vi:"Ch\xFAc m\u1EEBng n\u0103m m\u1EDBi \u0110inh M\xF9i",en:"Happy New Year \xB7 \u0110inh M\xF9i"})}),domIds:Object.freeze({bgLayer:"seasonal-bg-layer",decorLayer:"seasonal-decor-layer",pill:"seasonal-event-pill",crest:"seasonal-ny-crest",garland:"seasonal-ny-garland",fireworks:"seasonal-ny-fireworks"}),particleSpecs:Object.freeze([[4,13,.2,12,"mai"],[12,16,2.4,10,"peach"],[20,14,4.9,12,"mai"],[29,18,1.2,9,"sparkle"],[38,15,3.6,11,"peach"],[47,17,.8,10,"mai"],[56,13,5.2,12,"peach"],[64,16,2.3,9,"sparkle"],[72,14,4.1,12,"mai"],[80,19,1.6,10,"peach"],[87,15,3.3,11,"mai"],[94,17,.5,9,"sparkle"],[16,12,6.1,11,"peach"],[68,15,5.5,11,"mai"]]),theme:Object.freeze({id:"new-year",name:{vi:"N\u0103m m\u1EDBi \xB7 \u0110inh M\xF9i",en:"New Year \xB7 \u0110inh M\xF9i"},desc:{vi:"S\u1EAFc \u0111\u1ECF son & \xE1nh kim d\u1ECBu m\u1EAFt m\u1EEBng xu\xE2n \u0110inh M\xF9i",en:"Warm vermilion lacquer & champagne gold \u0110inh M\xF9i festive accent"},swatches:["#F7F2E7","#991B1B","#B45309"],pdfPalette:{petrol:"#991B1B",petrolDk:"#7F1D1D",slateBg:"#FCF9F2",slateHd:"#F5EFE0",border:"#DFD2B8",ruleLt:"#EDE4D1",ink:"#1C1917",body:"#44403C",muted:"#78716C",faint:"#A8A29E",roseBg:"#FEF2F2",roseInk:"#B91C1C",white:"#FFFFFF"}})});var l=(()=>{let y=`
        <svg viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="16" y1="1.5" x2="16" y2="6" stroke="#b45309" stroke-width="1.5" stroke-linecap="round"/>
            <rect x="11.5" y="5.5" width="9" height="2.6" rx="1.2" fill="#d97706"/>
            <ellipse cx="16" cy="15.5" rx="9.5" ry="8" fill="#b91c1c"/>
            <ellipse cx="16" cy="15.5" rx="5.2" ry="7.8" fill="#dc2626" opacity="0.65"/>
            <path d="M11 8.5 C12.5 13, 12.5 18, 11 22.5 M21 8.5 C19.5 13, 19.5 18, 21 22.5" stroke="#fbbf24" stroke-width="0.9" opacity="0.72"/>
            <circle cx="13" cy="13" r="1.4" fill="#fef3c7" opacity="0.55"/>
            <rect x="12" y="23" width="8" height="2.4" rx="1.1" fill="#d97706"/>
            <line x1="16" y1="25.4" x2="16" y2="31.5" stroke="#b91c1c" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="14" y1="25.6" x2="13.2" y2="30.2" stroke="#d97706" stroke-width="1" stroke-linecap="round"/>
            <line x1="18" y1="25.6" x2="18.8" y2="30.2" stroke="#d97706" stroke-width="1" stroke-linecap="round"/>
        </svg>`;function o(){let c=[["#b91c1c","#fca5a5","#d97706","a"],["#d97706","#fde68a","#b91c1c","b"],["#991b1b","#fecaca","#eab308","a"],["#c59b27","#fef08a","#991b1b","b"]],a="M0,2",n="";for(let r=0;r<22;r++){let s=r*80,e=s+80/2,k=s+80;a+=` Q${e},10 ${k},2`;let[u,v,d,S]=c[r%c.length];n+=`
                <g class="ny-lantern ny-lantern-${S}">
                    <circle class="ny-lantern-halo" cx="${e}" cy="11.5" r="5.6" fill="${v}"/>
                    <rect x="${e-2}" y="6.2" width="4" height="1.5" rx="0.6" fill="${d}"/>
                    <ellipse cx="${e}" cy="11.2" rx="3.4" ry="3.3" fill="${u}"/>
                    <circle cx="${e-1}" cy="10.2" r="0.8" fill="#fffbeb" opacity="0.78"/>
                    <rect x="${e-1.8}" y="14.3" width="3.6" height="1.3" rx="0.5" fill="${d}"/>
                    <line x1="${e}" y1="15.6" x2="${e}" y2="18.5" stroke="${d}" stroke-width="0.9" stroke-linecap="round"/>
                </g>`}return`<svg viewBox="0 0 1760 20" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="${a}" fill="none" stroke="#b45309" stroke-width="1.1" stroke-opacity="0.48"/>
            ${n}
        </svg>`}let g=`
        <svg viewBox="0 0 170 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="8" cy="20" r="1.4" fill="#d97706"/>
            <circle cx="17" cy="14" r="1.8" fill="#eab308"/>
            <circle cx="24" cy="23" r="1.2" fill="#dc2626"/>
            <circle cx="33" cy="17" r="1.5" fill="#d97706"/>
            <path d="M40 12 L41.2 15.2 L44.4 16.4 L41.2 17.6 L40 20.8 L38.8 17.6 L35.6 16.4 L38.8 15.2 Z" fill="#eab308"/>
            <path d="M46 25 C54 20, 66 20, 74 24 C82 18, 98 18, 108 23 C118 19, 130 20, 140 24" stroke="#c59b27" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>
            <path d="M56 28 C68 25, 84 26, 98 28 C110 25, 124 26, 134 28" stroke="#d97706" stroke-width="1" stroke-linecap="round" opacity="0.48"/>
            <g transform="translate(54, 7)">
                <ellipse cx="9" cy="10" rx="6.5" ry="7.2" fill="#b91c1c"/>
                <ellipse cx="9" cy="10" rx="3.4" ry="7" fill="#ef4444" opacity="0.55"/>
                <rect x="6" y="2.2" width="6" height="1.6" rx="0.7" fill="#d97706"/>
                <rect x="6.5" y="16.8" width="5" height="1.5" rx="0.6" fill="#d97706"/>
                <line x1="9" y1="18.3" x2="9" y2="23" stroke="#b91c1c" stroke-width="1.1" stroke-linecap="round"/>
                <circle cx="9" cy="11" r="2" fill="#fef08a" opacity="0.65"/>
            </g>
            <g transform="translate(88, 3)">
                <circle cx="11" cy="13" r="10.5" fill="#fde68a" opacity="0.28"/>
                <ellipse cx="11" cy="12" rx="8.2" ry="8.8" fill="#991b1b"/>
                <ellipse cx="11" cy="12" rx="4.4" ry="8.5" fill="#dc2626" opacity="0.65"/>
                <path d="M6.8 6 C8.4 10, 8.4 14, 6.8 18 M15.2 6 C13.6 10, 13.6 14, 15.2 18" stroke="#fbbf24" stroke-width="0.9" opacity="0.8"/>
                <rect x="7.4" y="2.5" width="7.2" height="2" rx="0.9" fill="#d97706"/>
                <rect x="7.8" y="20.4" width="6.4" height="1.8" rx="0.8" fill="#d97706"/>
                <line x1="11" y1="22.2" x2="11" y2="28" stroke="#b91c1c" stroke-width="1.3" stroke-linecap="round"/>
                <line x1="9.2" y1="22.4" x2="8.4" y2="26.4" stroke="#d97706" stroke-width="0.9" stroke-linecap="round"/>
                <line x1="12.8" y1="22.4" x2="13.6" y2="26.4" stroke="#d97706" stroke-width="0.9" stroke-linecap="round"/>
            </g>
            <g transform="translate(132, 13)">
                <g stroke="#d97706" stroke-width="1.15" stroke-linecap="round">
                    <line x1="0" y1="-3.5" x2="0" y2="-9.5"/><line x1="0" y1="3.5" x2="0" y2="9.5"/>
                    <line x1="-3.5" y1="0" x2="-9.5" y2="0"/><line x1="3.5" y1="0" x2="9.5" y2="0"/>
                    <line x1="-2.5" y1="-2.5" x2="-6.8" y2="-6.8"/><line x1="2.5" y1="2.5" x2="6.8" y2="6.8"/>
                    <line x1="2.5" y1="-2.5" x2="6.8" y2="-6.8"/><line x1="-2.5" y1="2.5" x2="-6.8" y2="6.8"/>
                </g>
                <circle cx="0" cy="0" r="2.1" fill="#b91c1c"/>
            </g>
            <g transform="translate(154, 17)">
                <circle cx="0" cy="-3.2" r="2.3" fill="#eab308"/><circle cx="3" cy="-1" r="2.3" fill="#f59e0b"/>
                <circle cx="1.9" cy="2.6" r="2.3" fill="#eab308"/><circle cx="-1.9" cy="2.6" r="2.3" fill="#f59e0b"/>
                <circle cx="-3" cy="-1" r="2.3" fill="#eab308"/>
                <circle cx="0" cy="0" r="1.2" fill="#991b1b"/>
            </g>
        </svg>`;function b(){return`
            <svg class="ny-sec-trim-svg" viewBox="0 0 180 26" preserveAspectRatio="xMaxYMin meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0,1.5 Q45,6 90,1.5 T180,1.5" stroke="#c59b27" stroke-width="1.1" stroke-opacity="0.55"/>
                <g class="ny-sec-lantern ny-sec-lantern-a" transform="translate(86, 1)">
                    <line x1="8" y1="0" x2="8" y2="3.5" stroke="#b45309" stroke-width="0.9"/>
                    <rect x="5.4" y="3.2" width="5.2" height="1.5" rx="0.6" fill="#d97706"/>
                    <ellipse cx="8" cy="8.6" rx="5.2" ry="4.6" fill="#b91c1c"/>
                    <ellipse cx="8" cy="8.6" rx="2.6" ry="4.4" fill="#ef4444" opacity="0.55"/>
                    <rect x="5.8" y="13" width="4.4" height="1.4" rx="0.5" fill="#d97706"/>
                    <line x1="8" y1="14.4" x2="8" y2="19.2" stroke="#d97706" stroke-width="1" stroke-linecap="round"/>
                </g>
                <g transform="translate(122, 8.5)">
                    <circle cx="0" cy="-3.4" r="2.6" fill="#eab308"/><circle cx="3.2" cy="-1" r="2.6" fill="#f59e0b"/>
                    <circle cx="2" cy="2.8" r="2.6" fill="#eab308"/><circle cx="-2" cy="2.8" r="2.6" fill="#f59e0b"/>
                    <circle cx="-3.2" cy="-1" r="2.6" fill="#eab308"/>
                    <circle cx="0" cy="0" r="1.3" fill="#991b1b"/>
                </g>
                <g class="ny-sec-lantern ny-sec-lantern-b" transform="translate(148, 1)">
                    <line x1="8" y1="0" x2="8" y2="4.2" stroke="#b45309" stroke-width="0.9"/>
                    <rect x="5.2" y="4" width="5.6" height="1.6" rx="0.6" fill="#d97706"/>
                    <ellipse cx="8" cy="9.8" rx="5.6" ry="4.8" fill="#991b1b"/>
                    <ellipse cx="8" cy="9.8" rx="2.8" ry="4.6" fill="#dc2626" opacity="0.62"/>
                    <circle cx="6.8" cy="8.6" r="1" fill="#fef3c7" opacity="0.7"/>
                    <rect x="5.6" y="14.4" width="4.8" height="1.4" rx="0.5" fill="#d97706"/>
                    <line x1="8" y1="15.8" x2="8" y2="21.5" stroke="#b91c1c" stroke-width="1.05" stroke-linecap="round"/>
                </g>
            </svg>`}function m(c){return c.map(([a,n,x,p,r])=>{let s=r==="mai"?"\u273F":r==="peach"?"\u2740":"\u2726";return`<span class="${`seasonal-particle ny-particle ny-${r}`}" style="left:${a}%;font-size:${p}px;animation-duration:${n}s;animation-delay:-${x}s">${s}</span>`}).join("")}function w(){return'<div class="seasonal-bg-photo ny-bg-photo"></div><div class="seasonal-bg-veil ny-bg-veil"></div>'}return Object.freeze({CREST_SVG:y,RUNNER_SVG:g,buildGarlandSvg:o,buildSectionLanternHtml:b,buildDecorHtml:m,buildBackgroundHtml:w})})();var i=f,t=i.domIds,h;(h=window.SeasonalManager)==null||h.definePlugin({id:i.id,schedule:i.schedule,labels:i.labels,domIds:t,theme:i.theme,buildSlots(y,o){return{background:{id:t.bgLayer,className:"seasonal-bg-layer ny-bg-layer",html:l.buildBackgroundHtml()},ambient:{id:t.decorLayer,className:"seasonal-ambient-layer seasonal-ny-decor-layer",html:l.buildDecorHtml(i.particleSpecs)},logoBadge:{id:t.crest,className:"seasonal-ny-crest",html:l.CREST_SVG},headerGarland:{id:t.garland,className:"seasonal-header-garland seasonal-ny-garland",html:l.buildGarlandSvg()},headerRunner:{id:t.fireworks,className:"seasonal-runner-track seasonal-ny-fireworks",html:`<div class="seasonal-runner-actor seasonal-ny-runner">${l.RUNNER_SVG}</div>`},sectionAccent:{className:"seasonal-section-accent ny-section-accent",html:l.buildSectionLanternHtml()},greetingPill:{id:t.pill,className:"seasonal-pill",icon:"\u{1F3EE}",label:o}}}});})();
