"use strict";(()=>{var f=Object.freeze({id:"christmas",schedule:Object.freeze({startMonth:11,startDay:25,endMonth:12,endDay:28}),labels:Object.freeze({name:Object.freeze({vi:"Gi\xE1ng sinh",en:"Christmas"}),greeting:Object.freeze({vi:"Gi\xE1ng sinh an l\xE0nh",en:"Season\u2019s Greetings"})}),domIds:Object.freeze({bgLayer:"seasonal-bg-layer",snowLayer:"seasonal-decor-layer",pill:"seasonal-event-pill",santaHat:"seasonal-santa-hat",lightsBar:"seasonal-lights-bar",sleigh:"seasonal-sleigh"}),snowSpecs:Object.freeze([[4,13,0,11],[12,16,2.2,9],[20,14,4.8,12],[29,18,1.1,8],[38,15,3.6,10],[47,17,.7,9],[56,13,5.1,11],[64,16,2.5,8],[72,14,4,12],[80,19,1.5,9],[87,15,3.2,10],[94,17,.4,8],[16,12,6,10],[68,15,5.4,9]]),theme:Object.freeze({id:"christmas",name:{vi:"Gi\xE1ng sinh \xB7 Th\xF4ng Noel",en:"Christmas \xB7 Spruce"},desc:{vi:"Xanh th\xF4ng & \u0111\u1ECF cranberry d\u1ECBu m\u1EAFt d\u1ECBp l\u1EC5",en:"Evergreen spruce & warm cranberry festive accent"},swatches:["#F4F1EA","#14532D","#991B1B"],pdfPalette:{petrol:"#14532D",petrolDk:"#0F3F22",slateBg:"#FAF7F1",slateHd:"#F2ECE1",border:"#D8D0C2",ruleLt:"#E6DFD3",ink:"#1C1917",body:"#44403C",muted:"#78716C",faint:"#A8A29E",roseBg:"#FEF2F2",roseInk:"#991B1B",white:"#FFFFFF"}})});var e=(()=>{let c=`
        <svg viewBox="0 0 38 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5 20 C8 7, 19 3, 29 10 C32 12, 34 15, 33 18 C30 15, 25 14, 21 15 C18 16, 16 18, 15 20 Z" fill="#c81e1e"/>
            <path d="M8 19 C11 10, 19 7, 27 11 C23 11, 16 14, 13 19 Z" fill="#dc2626" opacity="0.65"/>
            <path d="M16 17 C20 13, 27 13, 32 17" stroke="#991b1b" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
            <rect x="3" y="18.5" width="23" height="5.8" rx="2.9" fill="#fffdf9" stroke="#e4ddd0" stroke-width="0.9"/>
            <circle cx="33.2" cy="18.6" r="3.4" fill="#fffdf9" stroke="#e4ddd0" stroke-width="0.9"/>
        </svg>`;function n(){let l=[["#f59e0b","#fde68a","a"],["#dc2626","#fca5a5","b"],["#15803d","#86efac","a"],["#eab308","#fef08a","b"]],r="M0,2",i="";for(let o=0;o<24;o++){let p=o*72,t=p+72/2,C=p+72;r+=` Q${t},11 ${C},2`;let[L,k,x]=l[o%l.length];i+=`
                <g class="xmas-bulb xmas-bulb-${x}">
                    <rect x="${t-1.5}" y="6" width="3" height="2.4" rx="0.6" fill="#14532d"/>
                    <circle class="xmas-bulb-halo" cx="${t}" cy="11.5" r="5.5" fill="${k}"/>
                    <ellipse cx="${t}" cy="11.3" rx="2.6" ry="3.3" fill="${L}"/>
                    <circle cx="${t-.8}" cy="10.2" r="0.8" fill="#ffffff" opacity="0.75"/>
                </g>`}return`<svg viewBox="0 0 1728 20" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="${r}" fill="none" stroke="#166534" stroke-width="1.15" stroke-opacity="0.45"/>
            ${i}
        </svg>`}let m=`
        <svg viewBox="0 0 160 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle class="sleigh-star" cx="6" cy="21" r="1.2" fill="#d4a017"/>
            <circle class="sleigh-star" cx="14" cy="17" r="1.6" fill="#d4a017"/>
            <circle class="sleigh-star" cx="21" cy="23" r="1.1" fill="#c81e1e"/>
            <circle class="sleigh-star" cx="27" cy="19" r="1.3" fill="#d4a017"/>
            <path d="M32 27 C34 29.5, 42 30, 56 29.5 L66 29.5 C70 29.5, 72.5 27.5, 73 24.5" stroke="#991b1b" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M40 29.5 L42 25 M58 29.5 L57 25" stroke="#991b1b" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M35 16 C35 23, 39 26, 46 26 L61 26 C65 26, 68 23, 68 19 C64 20, 60 20, 58 17 L48 17 C45 17, 42 15, 38 14 Z" fill="#991b1b"/>
            <path d="M37 16 L66 20" stroke="#d4a017" stroke-width="1" opacity="0.8"/>
            <circle cx="43" cy="14" r="4.2" fill="#14532d"/>
            <circle cx="53.5" cy="12.5" r="2.7" fill="#c81e1e"/>
            <path d="M51 11 C52 7.5, 56 7.5, 58 10" fill="#c81e1e"/>
            <circle cx="58.3" cy="10" r="1" fill="#fffdf9"/>
            <path d="M50 18 C50 14.5, 57 14.5, 57 18 Z" fill="#b91c1c"/>
            <path d="M56 16 Q76 20 97 15.5 M56 16 Q96 22 135 14" stroke="#b48b3e" stroke-width="0.9" stroke-opacity="0.7"/>
            <g transform="translate(82, 8)">
                <ellipse cx="14" cy="12" rx="7.2" ry="3.3" fill="#6b5344"/>
                <path d="M19 10 L23 5.5 L27 6.5 L25 9 L20 12 Z" fill="#6b5344"/>
                <path d="M23.5 5.5 L22 1.5 M23.5 5.5 L25.5 2 M24.5 3.5 L27 2.5" stroke="#574134" stroke-width="1" stroke-linecap="round"/>
                <path d="M10 14 L6 20 M12 14.5 L11 20.5 M17 14 L21 19.5 M19 13.5 L24 18" stroke="#6b5344" stroke-width="1.35" stroke-linecap="round"/>
                <path d="M7 11 L4.5 9.5" stroke="#6b5344" stroke-width="1.2" stroke-linecap="round"/>
            </g>
            <g transform="translate(119, 6)">
                <ellipse cx="14" cy="12" rx="7.5" ry="3.4" fill="#5b4638"/>
                <path d="M19 10 L23.5 5.2 L28 6.5 L25.5 9 L20 12 Z" fill="#5b4638"/>
                <path d="M24 5.2 L22.5 1 M24 5.2 L26.5 1.5 M25.2 3.2 L28 2" stroke="#47352a" stroke-width="1" stroke-linecap="round"/>
                <path d="M10 14 L5.5 20 M12 14.5 L11 20.5 M17 14 L21.5 19.5 M19 13.5 L24.5 17.5" stroke="#5b4638" stroke-width="1.35" stroke-linecap="round"/>
                <path d="M7 11 L4.5 9.5" stroke="#5b4638" stroke-width="1.2" stroke-linecap="round"/>
                <circle cx="28.3" cy="6.9" r="1.5" fill="#dc2626"/>
            </g>
        </svg>`;function b(l){return l.map(([r,i,d,h])=>`<span class="seasonal-particle snow-flake" style="left:${r}%;font-size:${h}px;animation-duration:${i}s;animation-delay:-${d}s">\u2744</span>`).join("")}function u(){return`
            <svg class="xmas-snow-cap-svg" viewBox="0 0 640 20" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0,0 L640,0 L640,7 C624,12 608,6 590,10 C572,14 556,7 536,9 C518,11 504,5 486,11 C468,16 452,8 432,9 C414,10 398,5 380,10 C360,15 344,7 324,10 C306,13 292,6 274,10 C254,14 238,7 218,9 C198,11 182,5 162,12 C144,17 128,7 108,10 C88,13 72,6 52,11 C34,15 18,7 0,10 Z" fill="#ffffff" fill-opacity="0.96"/>
                <path d="M0,10 C18,7 34,15 52,11 C72,6 88,13 108,10 C128,7 144,17 162,12 C182,5 198,11 218,9 C238,7 254,14 274,10 C292,6 306,13 324,10 C344,7 360,15 380,10 C398,5 414,10 432,9 C452,8 468,16 486,11 C504,5 518,11 536,9 C556,7 572,14 590,10 C608,6 624,12 640,7" stroke="#cbd5e1" stroke-width="0.95" stroke-opacity="0.72"/>
                <path d="M48,11 L50,17 L52,11 M160,12 L162,19 L164,12 M378,10 L380,17 L382,10 M484,11 L486,18 L488,11 M588,10 L590,16 L592,10" fill="#e2eff8" fill-opacity="0.88"/>
            </svg>
            <span class="xmas-sec-flake xmas-sec-flake-a" aria-hidden="true">\u2744</span>
            <span class="xmas-sec-flake xmas-sec-flake-b" aria-hidden="true">\u2744</span>`}let w='<img class="seasonal-sidebar-img" src="events/christmas/sidebar.jpg" alt="" loading="lazy">';function y(){return'<div class="seasonal-bg-photo xmas-bg-photo"></div><div class="seasonal-bg-veil xmas-bg-veil"></div>'}return Object.freeze({SANTA_HAT_SVG:c,SLEIGH_SVG:m,SIDEBAR_SCENE_SVG:w,buildLightsSvg:n,buildSnowHtml:b,buildSectionSnowHtml:u,buildBackgroundHtml:y})})();var a=f,s=a.domIds,g;(g=window.SeasonalManager)==null||g.definePlugin({id:a.id,schedule:a.schedule,labels:a.labels,domIds:s,theme:a.theme,buildSlots(c,n){return{background:{id:s.bgLayer,className:"seasonal-bg-layer xmas-bg-layer",html:e.buildBackgroundHtml()},ambient:{id:s.snowLayer,className:"seasonal-ambient-layer seasonal-snow-layer",html:e.buildSnowHtml(a.snowSpecs)},logoBadge:{id:s.santaHat,className:"seasonal-santa-hat",html:e.SANTA_HAT_SVG},headerGarland:{id:s.lightsBar,className:"seasonal-header-garland seasonal-lights-bar",html:e.buildLightsSvg()},headerRunner:{id:s.sleigh,className:"seasonal-runner-track seasonal-sleigh-track",html:`<div class="seasonal-runner-actor seasonal-sleigh-runner">${e.SLEIGH_SVG}</div>`},sectionAccent:{className:"seasonal-section-accent xmas-section-accent",html:e.buildSectionSnowHtml()},greetingPill:{id:s.pill,className:"seasonal-pill",icon:"\u2744",label:n},sidebarDecor:{id:"seasonal-sidebar-decor",className:"seasonal-sidebar-decor xmas-sidebar-decor",html:e.SIDEBAR_SCENE_SVG}}}});})();
