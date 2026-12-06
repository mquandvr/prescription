"use strict";(()=>{var h=Object.freeze({id:"new-year",schedule:Object.freeze({startMonth:12,startDay:30,endMonth:1,endDay:7}),labels:Object.freeze({name:Object.freeze({vi:"T\u1EBFt \u0110inh M\xF9i 2027",en:"New Year 2027"}),greeting:Object.freeze({vi:"M\u1EEBng T\u1EBFt \u0110inh M\xF9i 2027",en:"Happy New Year 2027"})}),domIds:Object.freeze({bgLayer:"seasonal-bg-layer",decorLayer:"seasonal-decor-layer",pill:"seasonal-event-pill",crest:"seasonal-ny-crest",garland:"seasonal-ny-garland",fireworks:"seasonal-ny-fireworks"}),particleSpecs:Object.freeze([[4,13,.2,12,"mai"],[12,16,2.4,10,"peach"],[20,14,4.9,12,"mai"],[29,18,1.2,9,"sparkle"],[38,15,3.6,11,"peach"],[47,17,.8,10,"mai"],[56,13,5.2,12,"peach"],[64,16,2.3,9,"sparkle"],[72,14,4.1,12,"mai"],[80,19,1.6,10,"peach"],[87,15,3.3,11,"mai"],[94,17,.5,9,"sparkle"],[16,12,6.1,11,"peach"],[68,15,5.5,11,"mai"]]),theme:Object.freeze({id:"new-year",name:{vi:"T\u1EBFt 2027 \xB7 \u0110inh M\xF9i",en:"New Year 2027 \xB7 \u0110inh M\xF9i"},desc:{vi:"S\u1EAFc \u0111\u1ECF son & \xE1nh kim d\u1ECBu m\u1EAFt m\u1EEBng xu\xE2n \u0110inh M\xF9i 2027",en:"Warm vermilion lacquer & champagne gold for New Year 2027"},swatches:["#F7F2E7","#991B1B","#B45309"],pdfPalette:{petrol:"#991B1B",petrolDk:"#7F1D1D",slateBg:"#FCF9F2",slateHd:"#F5EFE0",border:"#DFD2B8",ruleLt:"#EDE4D1",ink:"#1C1917",body:"#44403C",muted:"#78716C",faint:"#A8A29E",roseBg:"#FEF2F2",roseInk:"#B91C1C",white:"#FFFFFF"}})});var t=(()=>{let d=`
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
        </svg>`;function n(){let o="M0,1.5",a="";for(let r=0;r<18;r++){let l=r*110,e=l+110/2,p=l+110;if(o+=` Q${e},6.5 ${p},1.5`,r>0&&(a+=`<circle cx="${l}" cy="2.2" r="1.4" fill="#d4a024" opacity="0.72"/>`),r%2===0){let s=r%4===0,u=s?"#991b1b":"#b45309",M=s?"#fca5a5":"#fde68a",L=s?"#f59e0b":"#fef08a";a+=`
                <g class="ny-lantern ny-lantern-${s?"a":"b"}">
                    <line x1="${e}" y1="4.2" x2="${e}" y2="6.2" stroke="#b45309" stroke-width="0.75"/>
                    <circle class="ny-lantern-halo" cx="${e}" cy="10.0" r="5.8" fill="${M}"/>
                    <rect x="${e-2.4}" y="6.0" width="4.8" height="1.2" rx="0.5" fill="#d97706"/>
                    <ellipse cx="${e}" cy="10.0" rx="4.4" ry="3.2" fill="${u}"/>
                    <path d="M${e-1.6},7.1 Q${e-2.3},10 ${e-1.6},12.9 M${e+1.6},7.1 Q${e+2.3},10 ${e+1.6},12.9" stroke="${L}" stroke-width="0.55" fill="none" opacity="0.78"/>
                    <rect x="${e-2.1}" y="12.9" width="4.2" height="1.1" rx="0.4" fill="#d97706"/>
                    <line x1="${e}" y1="14.0" x2="${e}" y2="17.2" stroke="#b91c1c" stroke-width="0.95" stroke-linecap="round"/>
                </g>`}else a+=`
                <g class="ny-lantern ny-lantern-b" transform="translate(${e}, 8.8)">
                    <ellipse cx="0" cy="-2.7" rx="1.5" ry="2.2" fill="#eab308"/>
                    <ellipse cx="2.5" cy="-0.8" rx="1.5" ry="2.2" fill="#f59e0b" transform="rotate(72 2.5 -0.8)"/>
                    <ellipse cx="1.6" cy="2.2" rx="1.5" ry="2.2" fill="#eab308" transform="rotate(144 1.6 2.2)"/>
                    <ellipse cx="-1.6" cy="2.2" rx="1.5" ry="2.2" fill="#f59e0b" transform="rotate(216 -1.6 2.2)"/>
                    <ellipse cx="-2.5" cy="-0.8" rx="1.5" ry="2.2" fill="#eab308" transform="rotate(288 -2.5 -0.8)"/>
                    <circle cx="0" cy="0" r="1.05" fill="#991b1b"/>
                    <circle cx="0" cy="0" r="0.45" fill="#fef3c7"/>
                </g>`}return`<svg viewBox="0 0 1980 19" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="${o}" fill="none" stroke="#c59b27" stroke-width="0.95" stroke-opacity="0.52"/>
            ${a}
        </svg>`}let k=`
        <svg viewBox="0 0 176 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- 1. Trailing apricot/peach blossoms & champagne-gold sparkles -->
            <g class="ny-trail-spark">
                <path d="M6 17.5 L6.9 19.6 L9 20.5 L6.9 21.4 L6 23.5 L5.1 21.4 L3 20.5 L5.1 19.6 Z" fill="#d97706"/>
                <circle cx="14.5" cy="14.5" r="1.25" fill="#eab308"/>
                <circle cx="20.5" cy="24.5" r="1.05" fill="#b91c1c"/>
                <path d="M26 14.2 L26.7 15.8 L28.3 16.5 L26.7 17.2 L26 18.8 L25.3 17.2 L23.7 16.5 L25.3 15.8 Z" fill="#d97706"/>
                <g transform="translate(11.5, 24.5)">
                    <circle cx="0" cy="-1.7" r="1.15" fill="#eab308"/>
                    <circle cx="1.6" cy="-0.5" r="1.15" fill="#f59e0b"/>
                    <circle cx="1" cy="1.4" r="1.15" fill="#eab308"/>
                    <circle cx="-1" cy="1.4" r="1.15" fill="#f59e0b"/>
                    <circle cx="-1.6" cy="-0.5" r="1.15" fill="#eab308"/>
                    <circle cx="0" cy="0" r="0.6" fill="#991b1b"/>
                </g>
                <g transform="translate(24, 10.5)">
                    <circle cx="0" cy="-1.4" r="1" fill="#e11d48" opacity="0.85"/>
                    <circle cx="1.3" cy="-0.4" r="1" fill="#fb7185" opacity="0.85"/>
                    <circle cx="0.8" cy="1.1" r="1" fill="#e11d48" opacity="0.85"/>
                    <circle cx="-0.8" cy="1.1" r="1" fill="#fb7185" opacity="0.85"/>
                    <circle cx="-1.3" cy="-0.4" r="1" fill="#e11d48" opacity="0.85"/>
                    <circle cx="0" cy="0" r="0.5" fill="#fde68a"/>
                </g>
            </g>

            <!-- 2. Ornate vermilion-and-gold 2027 palanquin scroll cart -->
            <g class="ny-carriage-2027">
                <!-- Upturned pagoda canopy & gold finial -->
                <circle cx="62" cy="4.6" r="1.35" fill="#eab308"/>
                <path d="M35 9.8 C40 6.4, 48 6, 62 6 C76 6, 84 6.4, 89 9.8 Z" fill="#991b1b" stroke="#d97706" stroke-width="0.95" stroke-linejoin="round"/>
                <!-- Lacquer carriage body & rolled scroll plaque -->
                <rect x="37" y="9.5" width="50" height="15.5" rx="2.8" fill="#991b1b" stroke="#d97706" stroke-width="0.95"/>
                <rect x="38.4" y="12.2" width="2.2" height="10" rx="1.1" fill="#d97706"/>
                <rect x="83.4" y="12.2" width="2.2" height="10" rx="1.1" fill="#d97706"/>
                <rect x="40.4" y="11" width="43.2" height="12.4" rx="1.8" fill="#fffbeb" stroke="#eab308" stroke-width="0.85"/>
                <!-- Crisp vector "2027" numerals (font-independent) -->
                <g id="ny-year-2027" stroke="#7f1d1d" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M45.8 14.8 C45.8 13.1, 51.2 13.1, 51.2 15.1 C51.2 17.2, 46 19.2, 45.6 21 L51.4 21"/>
                    <rect x="54.8" y="13.2" width="5.4" height="7.8" rx="2.7"/>
                    <path d="M63.8 14.8 C63.8 13.1, 69.2 13.1, 69.2 15.1 C69.2 17.2, 64 19.2, 63.6 21 L69.4 21"/>
                    <path d="M72.6 13.4 L78.4 13.4 L74.6 21"/>
                </g>
                <!-- Undercarriage shaft & front hitch -->
                <path d="M34 26 L88 26 Q91.5 25.8, 93.5 23.2" stroke="#991b1b" stroke-width="1.35" stroke-linecap="round"/>
                <!-- Spoked wheels -->
                <g stroke="#991b1b" stroke-width="1.3">
                    <circle cx="47" cy="28" r="4.1" fill="#fef3c7" fill-opacity="0.45"/>
                    <line x1="47" y1="24.2" x2="47" y2="31.8" stroke="#d97706" stroke-width="0.85"/>
                    <line x1="43.2" y1="28" x2="50.8" y2="28" stroke="#d97706" stroke-width="0.85"/>
                    <circle cx="47" cy="28" r="1.25" fill="#d97706" stroke="none"/>
                    <circle cx="77" cy="28" r="4.1" fill="#fef3c7" fill-opacity="0.45"/>
                    <line x1="77" y1="24.2" x2="77" y2="31.8" stroke="#d97706" stroke-width="0.85"/>
                    <line x1="73.2" y1="28" x2="80.8" y2="28" stroke="#d97706" stroke-width="0.85"/>
                    <circle cx="77" cy="28" r="1.25" fill="#d97706" stroke="none"/>
                </g>
            </g>

            <!-- 3. Curved twin champagne-gold reins / silk traces -->
            <g class="ny-reins">
                <path d="M86 17 Q121 22.5 156.5 19.5" stroke="#d97706" stroke-width="1" stroke-opacity="0.84" stroke-linecap="round"/>
                <path d="M88 22 Q123 26 158.8 21.5" stroke="#b45309" stroke-width="0.9" stroke-opacity="0.72" stroke-linecap="round"/>
            </g>

            <!-- 4. Nimble forward-striding \u0110inh M\xF9i goat -->
            <g class="ny-goat-actor" transform="translate(132, 5)">
                <g class="ny-goat-stride">
                    <!-- Upward goat tail -->
                    <path d="M7 16 Q3.5 13, 5.5 10.5" stroke="#8c6239" stroke-width="1.6" stroke-linecap="round"/>
                    <!-- Galloping hind & front legs -->
                    <path d="M10 20 L5.5 25.5" stroke="#78532f" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M12.5 20.5 L10.5 26.2" stroke="#9a7248" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M22 19.5 L26.5 24.5" stroke="#78532f" stroke-width="1.5" stroke-linecap="round"/>
                    <path d="M23.5 18.8 L29.2 21.8 L31.2 24.2" stroke="#9a7248" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <!-- Agile torso & warm belly highlight -->
                    <ellipse cx="16.5" cy="17.5" rx="9.5" ry="4.4" fill="#9a7248" transform="rotate(-6 16.5 17.5)"/>
                    <path d="M10 19.5 Q16.5 21.5 23 18.5" stroke="#fde68a" stroke-width="1.1" stroke-opacity="0.55" stroke-linecap="round"/>
                    <!-- Neck, head, muzzle & eye -->
                    <path d="M22 15.5 L27 9.2 L33.5 9.8 L34.5 11.8 L30.2 13.2 L25.5 18 Z" fill="#9a7248"/>
                    <circle cx="33.8" cy="10.6" r="0.8" fill="#5c4024"/>
                    <circle cx="30.2" cy="10.2" r="0.65" fill="#fffbeb"/>
                    <!-- Bearded chin & perked ear -->
                    <path d="M30.5 13 L29.2 16.5 L31.6 15.2 Z" fill="#78532f"/>
                    <path d="M27.8 9.6 L25 7.4 L26.5 10.5 Z" fill="#855e38"/>
                    <!-- Twin curved scimitar horns -->
                    <path d="M28.2 9.2 C26.5 4.2, 21.5 2.5, 18.2 4.5" stroke="#6b4826" stroke-width="1.35" stroke-linecap="round"/>
                    <path d="M29.4 9.2 C28.2 3.8, 23.2 1.6, 19.8 3.2" stroke="#855e38" stroke-width="1.35" stroke-linecap="round"/>
                    <!-- Festive vermilion collar, trailing silk ribbon & gold bell -->
                    <path d="M23.5 14.5 Q19 13.5 16 15" stroke="#dc2626" stroke-width="1.1" stroke-linecap="round" opacity="0.88"/>
                    <path d="M22.8 14.2 L27 16.2" stroke="#b91c1c" stroke-width="1.8" stroke-linecap="round"/>
                    <circle cx="26.8" cy="16.5" r="1.2" fill="#eab308"/>
                </g>
            </g>
        </svg>`;function g(){return`
            <svg class="ny-sec-trim-svg" viewBox="0 0 244 30" preserveAspectRatio="xMaxYMin meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <!-- Gilded traditional Vietnamese corner fretwork (hoa v\u0103n tri\u1EC7n g\xF3c) -->
                <path d="M214 2.5 H241 V24 M222 5.5 H238 V17" stroke="#d4a63a" stroke-width="1" opacity="0.52" stroke-linecap="square"/>
                <!-- Soft golden silk cloud accent -->
                <path d="M36 13 C43 9, 53 9, 59 12.5 C65 10, 73 11, 77 14.5 C68 15.5, 47 15.5, 36 13 Z" fill="#d9a54c" opacity="0.24"/>
                <!-- Graceful dark-wood apricot branch sweeping in from top-right -->
                <path class="ny-sec-branch" d="M238 3 C212 5, 190 9.5, 162 12.5 C140 14.5, 118 13, 98 9.5" stroke="#6b4423" stroke-width="1.6" stroke-linecap="round" opacity="0.82"/>
                <path class="ny-sec-branch" d="M188 8.5 C179 14, 169 18, 155 20" stroke="#6b4423" stroke-width="1.15" stroke-linecap="round" opacity="0.72"/>
                <path class="ny-sec-branch" d="M142 13.5 C133 17.5, 123 19.5, 112 18.5" stroke="#6b4423" stroke-width="1.0" stroke-linecap="round" opacity="0.65"/>
                <!-- Small golden & pink buds -->
                <ellipse cx="96" cy="9" rx="2.4" ry="1.6" fill="#f59e0b" transform="rotate(-24 96 9)"/>
                <ellipse cx="111" cy="18.5" rx="2.2" ry="1.4" fill="#f43f5e" transform="rotate(14 111 18.5)"/>
                <ellipse cx="154" cy="20.2" rx="2.2" ry="1.5" fill="#f59e0b" transform="rotate(-12 154 20.2)"/>
                <!-- Soft pink hoa \u0111\xE0o blossom accent -->
                <g transform="translate(118, 12.5)">
                    <ellipse cx="0" cy="-3.2" rx="1.9" ry="2.7" fill="#fb7185"/>
                    <ellipse cx="3.0" cy="-1.0" rx="1.9" ry="2.7" fill="#f43f5e" transform="rotate(72 3.0 -1.0)"/>
                    <ellipse cx="1.9" cy="2.6" rx="1.9" ry="2.7" fill="#fb7185" transform="rotate(144 1.9 2.6)"/>
                    <ellipse cx="-1.9" cy="2.6" rx="1.9" ry="2.7" fill="#f43f5e" transform="rotate(216 -1.9 2.6)"/>
                    <ellipse cx="-3.0" cy="-1.0" rx="1.9" ry="2.7" fill="#fb7185" transform="rotate(288 -3.0 -1.0)"/>
                    <circle cx="0" cy="0" r="1.2" fill="#fde68a"/>
                </g>
                <!-- Layered 5-petal golden hoa mai blossom #1 -->
                <g class="ny-sec-lantern ny-sec-lantern-a" transform="translate(148, 11.5)">
                    <ellipse cx="0" cy="-3.8" rx="2.2" ry="3.2" fill="#fbbf24"/>
                    <ellipse cx="3.6" cy="-1.2" rx="2.2" ry="3.2" fill="#f59e0b" transform="rotate(72 3.6 -1.2)"/>
                    <ellipse cx="2.2" cy="3.1" rx="2.2" ry="3.2" fill="#fbbf24" transform="rotate(144 2.2 3.1)"/>
                    <ellipse cx="-2.2" cy="3.1" rx="2.2" ry="3.2" fill="#f59e0b" transform="rotate(216 -2.2 3.1)"/>
                    <ellipse cx="-3.6" cy="-1.2" rx="2.2" ry="3.2" fill="#fbbf24" transform="rotate(288 -3.6 -1.2)"/>
                    <circle cx="0" cy="0" r="1.5" fill="#991b1b"/>
                    <circle cx="0" cy="0" r="0.65" fill="#fef3c7"/>
                </g>
                <!-- Layered 5-petal golden hoa mai blossom #2 (focal bloom) -->
                <g transform="translate(182, 9.5)">
                    <ellipse cx="0" cy="-4.3" rx="2.5" ry="3.5" fill="#f59e0b"/>
                    <ellipse cx="4.1" cy="-1.3" rx="2.5" ry="3.5" fill="#eab308" transform="rotate(72 4.1 -1.3)"/>
                    <ellipse cx="2.5" cy="3.5" rx="2.5" ry="3.5" fill="#f59e0b" transform="rotate(144 2.5 3.5)"/>
                    <ellipse cx="-2.5" cy="3.5" rx="2.5" ry="3.5" fill="#eab308" transform="rotate(216 -2.5 3.5)"/>
                    <ellipse cx="-4.1" cy="-1.3" rx="2.5" ry="3.5" fill="#f59e0b" transform="rotate(288 -4.1 -1.3)"/>
                    <circle cx="0" cy="0" r="1.7" fill="#991b1b"/>
                    <circle cx="0" cy="0" r="0.7" fill="#fef3c7"/>
                </g>
                <!-- Twin swaying lacquer silk lanterns cleanly framed inside right corner -->
                <g class="ny-sec-lantern ny-sec-lantern-a" transform="translate(198, 4)">
                    <line x1="6.5" y1="0" x2="6.5" y2="2.6" stroke="#b45309" stroke-width="0.8"/>
                    <rect x="4.3" y="2.5" width="4.4" height="1.2" rx="0.4" fill="#d97706"/>
                    <ellipse cx="6.5" cy="7.2" rx="4.5" ry="3.5" fill="#b45309"/>
                    <path d="M4.6 4.1 Q3.8 7.2 4.6 10.3 M8.4 4.1 Q9.2 7.2 8.4 10.3" stroke="#fef08a" stroke-width="0.6" fill="none" opacity="0.75"/>
                    <rect x="4.6" y="10.5" width="3.8" height="1.1" rx="0.3" fill="#d97706"/>
                    <line x1="6.5" y1="11.6" x2="6.5" y2="16.8" stroke="#b91c1c" stroke-width="0.9" stroke-linecap="round"/>
                </g>
                <g class="ny-sec-lantern ny-sec-lantern-b" transform="translate(215, 3)">
                    <line x1="8.5" y1="0" x2="8.5" y2="3.2" stroke="#b45309" stroke-width="0.9"/>
                    <rect x="5.5" y="3.0" width="6.0" height="1.5" rx="0.5" fill="#d97706"/>
                    <ellipse cx="8.5" cy="9.0" rx="6.0" ry="4.7" fill="#991b1b"/>
                    <path d="M5.9 4.8 Q4.7 9.0 5.9 13.2 M11.1 4.8 Q12.3 9.0 11.1 13.2" stroke="#fbbf24" stroke-width="0.75" fill="none" opacity="0.8"/>
                    <rect x="5.9" y="13.4" width="5.2" height="1.4" rx="0.4" fill="#d97706"/>
                    <line x1="8.5" y1="14.8" x2="8.5" y2="22.0" stroke="#b91c1c" stroke-width="1.1" stroke-linecap="round"/>
                    <line x1="7.1" y1="15.0" x2="6.6" y2="19.6" stroke="#d97706" stroke-width="0.75" stroke-linecap="round"/>
                    <line x1="9.9" y1="15.0" x2="10.4" y2="19.6" stroke="#d97706" stroke-width="0.75" stroke-linecap="round"/>
                </g>
            </svg>`}function b(y){return y.map(([f,o,a,r,l])=>{let e=l==="mai"?"\u273F":l==="peach"?"\u2740":"\u2726";return`<span class="${`seasonal-particle ny-particle ny-${l}`}" style="left:${f}%;font-size:${r}px;animation-duration:${o}s;animation-delay:-${a}s">${e}</span>`}).join("")}let m='<img class="seasonal-sidebar-img" src="events/new-year/sidebar.png" alt="" loading="lazy">';function w(){return'<div class="seasonal-bg-photo ny-bg-photo"></div><div class="seasonal-bg-veil ny-bg-veil"></div>'}return Object.freeze({CREST_SVG:d,RUNNER_SVG:k,SIDEBAR_SCENE_SVG:m,buildGarlandSvg:n,buildSectionLanternHtml:g,buildDecorHtml:b,buildBackgroundHtml:w})})();var c=h,i=c.domIds,x;(x=window.SeasonalManager)==null||x.definePlugin({id:c.id,schedule:c.schedule,labels:c.labels,domIds:i,theme:c.theme,buildSlots(d,n){return{background:{id:i.bgLayer,className:"seasonal-bg-layer ny-bg-layer",html:t.buildBackgroundHtml()},ambient:{id:i.decorLayer,className:"seasonal-ambient-layer seasonal-ny-decor-layer",html:t.buildDecorHtml(c.particleSpecs)},logoBadge:{id:i.crest,className:"seasonal-ny-crest",html:t.CREST_SVG},headerGarland:{id:i.garland,className:"seasonal-header-garland seasonal-ny-garland",html:t.buildGarlandSvg()},headerRunner:{id:i.fireworks,className:"seasonal-runner-track seasonal-ny-fireworks",html:`<div class="seasonal-runner-actor seasonal-ny-runner">${t.RUNNER_SVG}</div>`},sectionAccent:{className:"seasonal-section-accent ny-section-accent",html:t.buildSectionLanternHtml()},greetingPill:{id:i.pill,className:"seasonal-pill",icon:'<svg width="12" height="13" viewBox="0 0 14 15" fill="none" aria-hidden="true"><line x1="7" y1="0.8" x2="7" y2="2.6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><rect x="4.6" y="2.6" width="4.8" height="1.5" rx="0.6" fill="currentColor"/><ellipse cx="7" cy="7.5" rx="4.5" ry="3.7" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2"/><rect x="4.9" y="11" width="4.2" height="1.4" rx="0.5" fill="currentColor"/><line x1="7" y1="12.4" x2="7" y2="14.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',label:n},sidebarDecor:{id:"seasonal-sidebar-decor",className:"seasonal-sidebar-decor ny-sidebar-decor",html:t.SIDEBAR_SCENE_SVG}}}});})();
