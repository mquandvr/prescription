"use strict";(()=>{var g=Object.freeze({id:"new-year",schedule:Object.freeze({startMonth:12,startDay:30,endMonth:1,endDay:7}),labels:Object.freeze({name:Object.freeze({vi:"N\u0103m m\u1EDBi \u0110inh M\xF9i",en:"New Year \xB7 \u0110inh M\xF9i"}),greeting:Object.freeze({vi:"Ch\xFAc m\u1EEBng n\u0103m m\u1EDBi \u0110inh M\xF9i",en:"Happy New Year \xB7 \u0110inh M\xF9i"})}),domIds:Object.freeze({bgLayer:"seasonal-bg-layer",decorLayer:"seasonal-decor-layer",pill:"seasonal-event-pill",crest:"seasonal-ny-crest",garland:"seasonal-ny-garland",fireworks:"seasonal-ny-fireworks"}),particleSpecs:Object.freeze([[4,13,.2,12,"mai"],[12,16,2.4,10,"peach"],[20,14,4.9,12,"mai"],[29,18,1.2,9,"sparkle"],[38,15,3.6,11,"peach"],[47,17,.8,10,"mai"],[56,13,5.2,12,"peach"],[64,16,2.3,9,"sparkle"],[72,14,4.1,12,"mai"],[80,19,1.6,10,"peach"],[87,15,3.3,11,"mai"],[94,17,.5,9,"sparkle"],[16,12,6.1,11,"peach"],[68,15,5.5,11,"mai"]]),theme:Object.freeze({id:"new-year",name:{vi:"N\u0103m m\u1EDBi \xB7 \u0110inh M\xF9i",en:"New Year \xB7 \u0110inh M\xF9i"},desc:{vi:"S\u1EAFc \u0111\u1ECF son & \xE1nh kim d\u1ECBu m\u1EAFt m\u1EEBng xu\xE2n \u0110inh M\xF9i",en:"Warm vermilion lacquer & champagne gold \u0110inh M\xF9i festive accent"},swatches:["#F7F2E7","#991B1B","#B45309"],pdfPalette:{petrol:"#991B1B",petrolDk:"#7F1D1D",slateBg:"#FCF9F2",slateHd:"#F5EFE0",border:"#DFD2B8",ruleLt:"#EDE4D1",ink:"#1C1917",body:"#44403C",muted:"#78716C",faint:"#A8A29E",roseBg:"#FEF2F2",roseInk:"#B91C1C",white:"#FFFFFF"}})});var r=(()=>{let y=`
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
        </svg>`;function o(){let l=[["#b91c1c","#fca5a5","#d97706","a"],["#d97706","#fde68a","#b91c1c","b"],["#991b1b","#fecaca","#eab308","a"],["#c59b27","#fef08a","#991b1b","b"]],n="M0,2",i="";for(let a=0;a<22;a++){let c=a*80,e=c+80/2,k=c+80;n+=` Q${e},10 ${k},2`;let[v,S,d,N]=l[a%l.length];i+=`
                <g class="ny-lantern ny-lantern-${N}">
                    <circle class="ny-lantern-halo" cx="${e}" cy="11.5" r="5.6" fill="${S}"/>
                    <rect x="${e-2}" y="6.2" width="4" height="1.5" rx="0.6" fill="${d}"/>
                    <ellipse cx="${e}" cy="11.2" rx="3.4" ry="3.3" fill="${v}"/>
                    <circle cx="${e-1}" cy="10.2" r="0.8" fill="#fffbeb" opacity="0.78"/>
                    <rect x="${e-1.8}" y="14.3" width="3.6" height="1.3" rx="0.5" fill="${d}"/>
                    <line x1="${e}" y1="15.6" x2="${e}" y2="18.5" stroke="${d}" stroke-width="0.9" stroke-linecap="round"/>
                </g>`}return`<svg viewBox="0 0 1760 20" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="${n}" fill="none" stroke="#b45309" stroke-width="1.1" stroke-opacity="0.48"/>
            ${i}
        </svg>`}let f=`
        <div class="ny-goat-herd" aria-hidden="true">
            <span class="ny-herd-spark">\u2726</span>
            <span class="ny-herd-petal">\u273F</span>
            <span class="ny-goat ny-goat-3">\u{1F410}</span>
            <span class="ny-goat ny-goat-2">\u{1F410}</span>
            <span class="ny-goat ny-goat-1">\u{1F410}</span>
            <span class="ny-herd-petal ny-herd-petal-lead">\u273F</span>
        </div>`;function x(){return`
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
            </svg>`}function b(l){return l.map(([n,i,p,h,a])=>{let c=a==="mai"?"\u273F":a==="peach"?"\u2740":"\u2726";return`<span class="${`seasonal-particle ny-particle ny-${a}`}" style="left:${n}%;font-size:${h}px;animation-duration:${i}s;animation-delay:-${p}s">${c}</span>`}).join("")}let w='<img class="seasonal-sidebar-img" src="events/new-year/sidebar.jpg" alt="" loading="lazy">';function u(){return'<div class="seasonal-bg-photo ny-bg-photo"></div><div class="seasonal-bg-veil ny-bg-veil"></div>'}return Object.freeze({CREST_SVG:y,RUNNER_SVG:f,SIDEBAR_SCENE_SVG:w,buildGarlandSvg:o,buildSectionLanternHtml:x,buildDecorHtml:b,buildBackgroundHtml:u})})();var s=g,t=s.domIds,m;(m=window.SeasonalManager)==null||m.definePlugin({id:s.id,schedule:s.schedule,labels:s.labels,domIds:t,theme:s.theme,buildSlots(y,o){return{background:{id:t.bgLayer,className:"seasonal-bg-layer ny-bg-layer",html:r.buildBackgroundHtml()},ambient:{id:t.decorLayer,className:"seasonal-ambient-layer seasonal-ny-decor-layer",html:r.buildDecorHtml(s.particleSpecs)},logoBadge:{id:t.crest,className:"seasonal-ny-crest",html:r.CREST_SVG},headerGarland:{id:t.garland,className:"seasonal-header-garland seasonal-ny-garland",html:r.buildGarlandSvg()},headerRunner:{id:t.fireworks,className:"seasonal-runner-track seasonal-ny-fireworks",html:`<div class="seasonal-runner-actor seasonal-ny-runner">${r.RUNNER_SVG}</div>`},sectionAccent:{className:"seasonal-section-accent ny-section-accent",html:r.buildSectionLanternHtml()},greetingPill:{id:t.pill,className:"seasonal-pill",icon:"\u{1F3EE}",label:o},sidebarDecor:{id:"seasonal-sidebar-decor",className:"seasonal-sidebar-decor ny-sidebar-decor",html:r.SIDEBAR_SCENE_SVG}}}});})();
