import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{P,r as c,L as b,x as E,j as T,k as L}from"./samples-yp9wDTQL.js";import"./index-Bc2G9s8g.js";const O={"3:4":"ops-xhs__cover--34","1:1":"ops-xhs__cover--11"};function n({data:s,previewedAt:f}){return e.jsx(P,{label:"小红书笔记",previewedAt:f,children:e.jsxs("article",{className:"ops-xhs","data-testid":"xhs-note",children:[e.jsx("div",{className:`ops-xhs__cover ${O[s.cover.ratio]}`,"data-testid":"xhs-cover","data-ratio":s.cover.ratio,children:e.jsx("span",{className:"ops-xhs__cover-hint",children:s.cover.hint||`封面图 ${s.cover.ratio}`})}),e.jsx("h1",{className:"ops-xhs__title","data-testid":"xhs-title",children:s.title||"（标题为空）"}),e.jsx("ul",{className:"ops-xhs__points","data-testid":"xhs-points",children:s.points.length===0?e.jsx("li",{className:"ops-xhs__point ops-xhs__point--empty",children:"（暂无要点）"}):s.points.map((o,i)=>e.jsx("li",{className:"ops-xhs__point",children:o?c(o):"（空要点）"},`point-${i}`))}),e.jsx("div",{className:"ops-xhs__tags","data-testid":"xhs-tags",children:s.tags.map((o,i)=>e.jsx("span",{className:"ops-xhs__tag","data-testid":"xhs-tag",children:c(`#${o}`)},`tag-${i}`))}),e.jsxs("div",{className:"ops-xhs__footer",children:[e.jsx("span",{className:"ops-xhs__author",children:"会员空间运营"}),e.jsx(b,{label:"立即报名"})]})]})})}try{n.displayName="XhsNotePreview",n.__docgenInfo={description:"Xiaohongshu note preview: cover placeholder, title, bulleted body, highlighted hashtags.",displayName:"XhsNotePreview",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'{ channel: "xhs_note"; title: string; cover: { ratio: "3:4" | "1:1"; hint: string; }; points: string[]; tags: string[]; signup?: { label: string; link: string; } | undefined; }'}},previewedAt:{defaultValue:null,description:"",name:"previewedAt",required:!1,type:{name:"string"}}}}}catch{}const p="2026-12-09 15:00",M={title:"Ops Preview/XhsNotePreview",component:n,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"小红书笔记预览：封面占位、标题、分点正文与话题标签高亮。"}}}},t={args:{data:L,previewedAt:p}},r={name:"超长文本边界",args:{data:T,previewedAt:p}},a={name:"空字段边界",args:{data:E,previewedAt:p}};var d,l,h,m,x;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    data: xhsNoteSample,
    previewedAt: STAMP
  }
}`,...(h=(l=t.parameters)==null?void 0:l.docs)==null?void 0:h.source},description:{story:"可读长文本：正常长度的小红书笔记。",...(x=(m=t.parameters)==null?void 0:m.docs)==null?void 0:x.description}}};var _,g,u,v,N;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: "超长文本边界",
  args: {
    data: xhsNoteLong,
    previewedAt: STAMP
  }
}`,...(u=(g=r.parameters)==null?void 0:g.docs)==null?void 0:u.source},description:{story:"超长文本边界：长句要点、10 个话题标签与英文长词。",...(N=(v=r.parameters)==null?void 0:v.docs)==null?void 0:N.description}}};var y,j,w,A,S;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: "空字段边界",
  args: {
    data: xhsNoteEmpty,
    previewedAt: STAMP
  }
}`,...(w=(j=a.parameters)==null?void 0:j.docs)==null?void 0:w.source},description:{story:"空字段边界：标题、要点与话题标签全为空。",...(S=(A=a.parameters)==null?void 0:A.docs)==null?void 0:S.description}}};const R=["ReadableCopy","OverflowStress","EmptyFields"];export{a as EmptyFields,r as OverflowStress,t as ReadableCopy,R as __namedExportsOrder,M as default};
