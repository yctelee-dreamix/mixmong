// 홈페이지 08 진단 도구 구역: 이름, 고민, 설명, 주소, 색, 그림
const I = {
  shop: '<path d="M10 26h44v26a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#fff"/><path d="M13 10h38l6 14a7 7 0 0 1-12.5 4 7 7 0 0 1-12.5 0 7 7 0 0 1-12.5 0A7 7 0 0 1 7 24z" fill="#F3DE9A"/><circle cx="31" cy="41" r="8" fill="none" stroke="#141B27" stroke-width="4"/><path d="M37 47l6 6" stroke="#141B27" stroke-width="4" stroke-linecap="round"/>',
  bulb: '<path d="M32 6a19 19 0 0 0-11 34.500V46h22v-5.500A19 19 0 0 0 32 6z" fill="#F3DE9A"/><path d="M24 50h16M27 56h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M26 27l6 6 6-6M32 33v12" fill="none" stroke="#141B27" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>',
  reel: '<rect x="15" y="5" width="34" height="54" rx="7" fill="#141B27"/><rect x="20" y="12" width="24" height="7" rx="2" fill="#fff"/><path d="M27 27l13 8-13 8z" fill="#F3DE9A" stroke="#F3DE9A" stroke-width="3" stroke-linejoin="round"/><path d="M21 52h13" stroke="#5797C5" stroke-width="4" stroke-linecap="round"/>',
  page: '<rect x="11" y="5" width="42" height="54" rx="6" fill="#fff"/><rect x="18" y="12" width="28" height="12" rx="3" fill="#5797C5"/><path d="M18 34l3.500 3.500L28 31M18 47l3.500 3.500L28 44" fill="none" stroke="#2F6F9F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 35h12M34 48h12" stroke="#222831" stroke-width="4" stroke-linecap="round"/>',
};
const T = [
  ['마케팅 자가 진단하기', '무엇부터 고쳐야 할지 모르겠어요', '약한 곳 하나와 먼저 운영할 채널, 4주 동안 할 일을 찾아 드립니다.', '/diagnosis', 'c1', 'shop', '처음이라면 여기부터'],
  ['AI 아이디어 스튜디오', '사업의 다음 방향이 고민이에요', '고민을 적으면 참고용 아이디어 5개와 실행 순서를 정리해 드립니다.', 'https://mix-mong-idea-studio.vercel.app/', 'c2', 'bulb', ''],
  ['릴스 성공 가이드', '릴스를 올려도 반응이 없어요', '12문항으로 약한 곳을 찾고, 다음 릴스 한 편의 구성까지 보여 드립니다.', '/reels', 'c3', 'reel', ''],
  ['상세페이지 체크리스트', '페이지는 보는데 문의가 없어요', '업종을 고르고 12문항에 답하면, 고칠 곳부터 정리한 체크리스트가 나옵니다.', '/checklist', 'c4', 'page', ''],
];
const rows = T.map(([n, q, d, u, c, i, f]) => `
      <li><a class="${c}" href="${u}" target="_blank" rel="noopener"><svg class="ti" viewBox="0 0 64 64" aria-hidden="true">${I[i]}</svg><span class="tn"><span class="tq">“${q}”</span><b>${n}</b><span class="td">${d}</span>${f ? `<em>${f}</em>` : ''}</span><svg class="ta" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sr">(새 창)</span></a></li>`).join('');
const section = `<!-- 08 진단 도구 -->
<section class="plain tools" id="tools" aria-labelledby="toolsTitle">
  <div class="wrap">
    <div class="reveal">
      <p class="tag">08 · 진단 도구</p>
      <h2 id="toolsTitle">지금 막힌 곳부터 골라 보세요</h2>
      <p class="diag-lead">믹스몽이 만든 진단 도구 네 가지입니다. 내 고민과 가까운 것 하나로 시작하세요.</p>
    </div>
    <ul class="tool-list">${rows}
    </ul>
    <p class="diag-note">도구는 새 창에서 열립니다. 결과는 스스로 점검하기 위한 참고용이며, 매출이나 검색 순위를 보장하지 않습니다.</p>
  </div>
</section>

`;
const css = `<style>.tools{background:#fff}.tool-list{list-style:none;margin:36px 0 20px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.tool-list li{display:grid}.tool-list a{position:relative;display:grid;grid-template-columns:92px minmax(0,1fr);gap:24px;align-items:start;padding:32px 64px 32px 30px;border-radius:26px;transition:transform .25s var(--ease)}.tool-list a:hover{transform:translateY(-4px)}.tool-list a:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.tool-list .c1{background:#2F6F9F;color:#fff}.tool-list .c2{background:#141B27;color:#fff}.tool-list .c3{background:#F3DE9A;color:#222831}.tool-list .c4{background:#DCEAF2;color:#222831}.tool-list .ti{width:92px;height:92px}.tool-list .tn{display:block}.tool-list .tq{display:block;font-size:16px;font-weight:600;line-height:1.5}.tool-list b{display:block;margin-top:4px;font-size:clamp(28px,2.5vw,34px);font-weight:800;line-height:1.25;letter-spacing:-.035em}.tool-list .td{display:block;margin-top:10px;font-size:16px;line-height:1.6}.tool-list em{display:inline-block;margin-top:14px;font-style:normal;font-size:14px;font-weight:700;background:#F3DE9A;color:#222831;border-radius:99px;padding:5px 14px}.tool-list .ta{position:absolute;right:22px;top:26px;width:28px;height:28px}.tools h2{text-wrap:balance}@media (max-width:1060px){.tool-list a{grid-template-columns:68px minmax(0,1fr);gap:18px;padding:26px 50px 26px 22px}.tool-list .ti{width:68px;height:68px}}@media (max-width:860px){.tool-list{grid-template-columns:minmax(0,1fr);gap:12px;margin-top:26px}.tool-list a{display:block;padding:22px 20px 24px;border-radius:22px}.tool-list .ti{width:60px;height:60px;display:block;margin:0 0 14px -7px}.tool-list b{font-size:clamp(26px,8vw,32px)}.tool-list .ta{right:18px;top:20px}}@media (min-width:861px) and (max-width:1060px){.menu{gap:12px;font-size:13px;white-space:nowrap}.nav .btn{white-space:nowrap;padding:10px 13px;font-size:13px}}@media (prefers-reduced-motion:reduce){.tool-list a{transition:none}}</style>\n</head>`;
export default [
  ['<!-- 08 사업 고민 진단 -->\n', section + '<!-- 09 사업 고민 진단 -->\n'],
  ['08 · 사업 고민 진단', '09 · 사업 고민 진단'],
  ['09 · 진행 방식', '10 · 진행 방식'],
  ['<a href="#awards">수상</a><a href="#diagnosis">고민 진단</a>', '<a href="#awards">수상</a><a href="#tools">진단 도구</a><a href="#diagnosis">고민 진단</a>'],
  ['      <li><a href="#diagnosis"><small>진단</small>', '      <li><a href="#tools"><small>도구</small><b>진단 도구 4가지</b><span>자가 진단, 아이디어, 릴스, 상세페이지</span></a></li>\n      <li><a href="#diagnosis"><small>진단</small>'],
  ['</head>', css],
];
