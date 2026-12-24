// 홈페이지 문구와 모양 고친 기록. [바꿀 글, 새 글] 순서로 한 번씩만 바뀐다
export const base = [
  ['<title>MIX MONG · ', '<meta name="naver-site-verification" content="7d0785bd4aff0394895e197f28c3e40ab5dbda6f" />\n<title>MIX MONG 믹스몽 · '],
  ['01 · 뿌리 · MIX MONG 소개', '01 · 뿌리 · MIX MONG(믹스몽) 소개'],
  ['<p class="body">MIX는 다양한 생각과', '<p class="body">믹스몽(MIX MONG)의 MIX는 다양한 생각과'],
  ['<b>MIX MONG</b> · 운영', '<b>MIX MONG(믹스몽)</b> · 운영'],
];
export const hero = [
  ['<p class="lede">빈 가지에 빛이 닿으면 꽃이 피듯, 대표님의 생각 한 줄을 <br>', '<p class="lede">빈 가지에 빛이 닿으면 꽃이 피듯, <br class="mbr">대표님의 생각 한 줄을 <br>'],
  ['<p class="creed"><b>돈은 아끼고, 시간은 벌고, 꿈은 이루고.</b></p>', '<p class="creed"><b>돈은 아끼고, 시간은 벌고, 꿈은 이루고.</b></p>\n    <p class="creed-sub">AI 비서 시대에 살아남는 법을 <br class="mbr">함께 고민합니다.</p>'],
  ['</head>', '<style>.mbr{display:none}.hero .creed-sub{margin-top:8px;font-size:clamp(16px,1.45vw,19px);line-height:1.6;color:var(--ink)}@media (max-width:860px){.mbr{display:inline}.slogan b{display:block;margin:0 0 2px}.hero .cta{margin-top:24px}}@media (max-width:860px) and (max-height:780px){.hero .hero-copy{padding-top:96px}.hero .hint{display:none}}</style>\n</head>'],
];
export const fix = [
  ['LG_AT = [.12, .38, .62], lgA', 'LG_AT = innerWidth <= 860 ? [.26, .46, .66] : [.12, .38, .62], lgA'],
  ['(to ? .05 : .035) * dt)', '(to ? .05 : innerWidth <= 860 ? .2 : .035) * dt)'],
  ['    legend.style.opacity = A[0].toFixed(3);\n    if (bC', "    legend.style.opacity = A[0].toFixed(3); heroS.classList.toggle('copy-off', innerWidth <= 860 && bC > .22);\n    if (bC"],
  ['</head>', '<style>@media (max-width:860px) and (prefers-reduced-motion:no-preference){.hero .hero-copy{opacity:calc(1 - (var(--bp,0) - .09)*8)}.hero.copy-off .hero-copy{visibility:hidden}}@media (max-width:860px) and (prefers-reduced-motion:reduce){.hero{height:auto;padding-bottom:28px}.hero .hero-copy{height:auto;padding-bottom:0}.legend{position:relative;left:auto!important;top:auto!important;margin:28px 20px 0}}</style>\n</head>'],
];
