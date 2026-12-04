"use strict";(()=>{var g=Object.freeze({id:"christmas",schedule:Object.freeze({startMonth:11,startDay:25,endMonth:12,endDay:28}),labels:Object.freeze({name:Object.freeze({vi:"Gi\xE1ng sinh",en:"Christmas"}),greeting:Object.freeze({vi:"Gi\xE1ng sinh an l\xE0nh",en:"Season\u2019s Greetings"})}),domIds:Object.freeze({bgLayer:"seasonal-bg-layer",snowLayer:"seasonal-decor-layer",pill:"seasonal-event-pill",santaHat:"seasonal-santa-hat",lightsBar:"seasonal-lights-bar",sleigh:"seasonal-sleigh"}),snowSpecs:Object.freeze([[4,13,0,11],[12,16,2.2,9],[20,14,4.8,12],[29,18,1.1,8],[38,15,3.6,10],[47,17,.7,9],[56,13,5.1,11],[64,16,2.5,8],[72,14,4,12],[80,19,1.5,9],[87,15,3.2,10],[94,17,.4,8],[16,12,6,10],[68,15,5.4,9]]),theme:Object.freeze({id:"christmas",name:{vi:"Gi\xE1ng sinh \xB7 Th\xF4ng Noel",en:"Christmas \xB7 Spruce"},desc:{vi:"Xanh th\xF4ng & \u0111\u1ECF cranberry d\u1ECBu m\u1EAFt d\u1ECBp l\u1EC5",en:"Evergreen spruce & warm cranberry festive accent"},swatches:["#F4F1EA","#14532D","#991B1B"],pdfPalette:{petrol:"#14532D",petrolDk:"#0F3F22",slateBg:"#FAF7F1",slateHd:"#F2ECE1",border:"#D8D0C2",ruleLt:"#E6DFD3",ink:"#1C1917",body:"#44403C",muted:"#78716C",faint:"#A8A29E",roseBg:"#FEF2F2",roseInk:"#991B1B",white:"#FFFFFF"}})});var s=(()=>{let d=`
        <svg viewBox="0 0 38 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M5 20 C8 7, 19 3, 29 10 C32 12, 34 15, 33 18 C30 15, 25 14, 21 15 C18 16, 16 18, 15 20 Z" fill="#c81e1e"/>
            <path d="M8 19 C11 10, 19 7, 27 11 C23 11, 16 14, 13 19 Z" fill="#dc2626" opacity="0.65"/>
            <path d="M16 17 C20 13, 27 13, 32 17" stroke="#991b1b" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
            <rect x="3" y="18.5" width="23" height="6" rx="3" fill="#f7f0e2" stroke="#968672" stroke-width="1.3"/>
            <path d="M6.8 21.5H10.5M13.5 21.5H17.2M20.2 21.5H22.4" stroke="#bfa98e" stroke-width="1.1" stroke-linecap="round"/>
            <circle cx="33.2" cy="18.6" r="3.4" fill="#f7f0e2" stroke="#968672" stroke-width="1.3"/>
            <path d="M31.6 19.6C32.4 20.4 33.8 20.4 34.6 19.6" stroke="#bfa98e" stroke-width="0.95" stroke-linecap="round"/>
        </svg>`;function n(){let o=[["#d4a63a","#fef3c7","a"],["#a82828","#fecaca","b"],["#2d7a4f","#bbf7d0","a"],["#e2b959","#fef9c3","b"]],c="M0,1.5",l="";for(let r=0;r<20;r++){let e=r*88,i=e+88/2,u=e+88;c+=` Q${i},7.2 ${u},1.5`,r>0&&(l+=`
                <g stroke="#1b6339" stroke-width="0.9" stroke-linecap="round" opacity="0.62">
                    <line x1="${e}" y1="2.2" x2="${e-5}" y2="5.5"/>
                    <line x1="${e}" y1="2.2" x2="${e+5}" y2="5.5"/>
                    <line x1="${e}" y1="2.2" x2="${e}" y2="6.2"/>
                </g>
                <circle cx="${e}" cy="2.6" r="1.2" fill="#b91c1c" opacity="0.72"/>`);let[L,k,C]=o[r%o.length];l+=`
                <g class="xmas-bulb xmas-bulb-${C}">
                    <rect x="${i-1.4}" y="5.1" width="2.8" height="2.0" rx="0.5" fill="#14532d"/>
                    <circle class="xmas-bulb-halo" cx="${i}" cy="10.2" r="4.6" fill="${k}"/>
                    <ellipse cx="${i}" cy="10.0" rx="2.3" ry="3.0" fill="${L}"/>
                    <circle cx="${i-.7}" cy="9.0" r="0.7" fill="#ffffff" opacity="0.72"/>
                </g>`}return`<svg viewBox="0 0 1760 19" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="${c}" fill="none" stroke="#166534" stroke-width="1.05" stroke-opacity="0.48"/>
            ${l}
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
        </svg>`;function b(o){return o.map(([c,l,h,p])=>`<span class="seasonal-particle snow-flake" style="left:${c}%;font-size:${p}px;animation-duration:${l}s;animation-delay:-${h}s">\u2744</span>`).join("")}function y(){return`
            <svg class="xmas-snow-cap-svg" viewBox="0 0 640 24" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path class="xmas-snow-cap-fill" d="M0,0 L640,0 L640,7 C622,12 604,6 584,10 C564,14 546,7 524,9 C504,11 486,5 466,11 C446,16 428,8 408,9 C388,10 370,5 350,10 C330,15 312,7 292,10 C272,13 254,6 234,10 C214,14 196,7 176,9 C156,11 138,5 118,11 C98,16 80,7 60,10 C40,13 22,6 0,10 Z"/>
                <path class="xmas-snow-cap-stroke" d="M0,10 C22,6 40,13 60,10 C80,7 98,16 118,11 C138,5 156,11 176,9 C196,7 214,14 234,10 C254,6 272,13 292,10 C312,7 330,15 350,10 C370,5 388,10 408,9 C428,8 446,16 466,11 C486,5 504,11 524,9 C546,7 564,14 584,10 C604,6 622,12 640,7" stroke-width="0.95"/>
                <path class="xmas-snow-icicle" d="M58,10 L60,17 L62,10 M174,9 L176,16 L178,9 M348,10 L350,17 L352,10 M464,11 L466,18 L468,11"/>
                <!-- Delicate evergreen holly sprig, winter berries & golden star on right -->
                <g transform="translate(566, 3)">
                    <path class="xmas-holly-leaf" d="M18,7 C13,3 6,4 2,9 C7,10 12,12 18,9 Z"/>
                    <path class="xmas-holly-leaf" d="M22,7 C27,3 34,4 38,9 C33,10 28,12 22,9 Z"/>
                    <path class="xmas-holly-leaf" d="M20,9 C17,13 18,17 20,19 C22,17 23,13 20,9 Z"/>
                    <circle class="xmas-holly-berry" cx="18.2" cy="8.2" r="2.1"/>
                    <circle class="xmas-holly-berry" cx="21.8" cy="8.2" r="2.1"/>
                    <circle class="xmas-holly-berry" cx="20.0" cy="10.8" r="2.1"/>
                    <circle cx="17.6" cy="7.5" r="0.6" fill="#fffdf9" opacity="0.8"/>
                    <circle cx="21.2" cy="7.5" r="0.6" fill="#fffdf9" opacity="0.8"/>
                </g>
                <path class="xmas-holly-star" d="M620,5 L621.4,8.6 L625,10 L621.4,11.4 L620,15 L618.6,11.4 L615,10 L618.6,8.6 Z"/>
                <g class="xmas-snow-flake-svg" stroke-width="0.9" stroke-linecap="round">
                    <path d="M548,5 L548,13 M544.5,7 L551.5,11 M551.5,7 L544.5,11"/>
                </g>
            </svg>`}let x='<img class="seasonal-sidebar-img" src="events/christmas/sidebar.png" alt="" loading="lazy">';function w(){return'<div class="seasonal-bg-photo xmas-bg-photo"></div><div class="seasonal-bg-veil xmas-bg-veil"></div>'}return Object.freeze({SANTA_HAT_SVG:d,SLEIGH_SVG:m,SIDEBAR_SCENE_SVG:x,buildLightsSvg:n,buildSnowHtml:b,buildSectionSnowHtml:y,buildBackgroundHtml:w})})();var t=g,a=t.domIds,f;(f=window.SeasonalManager)==null||f.definePlugin({id:t.id,schedule:t.schedule,labels:t.labels,domIds:a,theme:t.theme,buildSlots(d,n){return{background:{id:a.bgLayer,className:"seasonal-bg-layer xmas-bg-layer",html:s.buildBackgroundHtml()},ambient:{id:a.snowLayer,className:"seasonal-ambient-layer seasonal-snow-layer",html:s.buildSnowHtml(t.snowSpecs)},logoBadge:{id:a.santaHat,className:"seasonal-santa-hat",html:s.SANTA_HAT_SVG},headerGarland:{id:a.lightsBar,className:"seasonal-header-garland seasonal-lights-bar",html:s.buildLightsSvg()},headerRunner:{id:a.sleigh,className:"seasonal-runner-track seasonal-sleigh-track",html:`<div class="seasonal-runner-actor seasonal-sleigh-runner">${s.SLEIGH_SVG}</div>`},sectionAccent:{className:"seasonal-section-accent xmas-section-accent",html:s.buildSectionSnowHtml()},greetingPill:{id:a.pill,className:"seasonal-pill",icon:"\u2744",label:n},sidebarDecor:{id:"seasonal-sidebar-decor",className:"seasonal-sidebar-decor xmas-sidebar-decor",html:s.SIDEBAR_SCENE_SVG}}}});})();
