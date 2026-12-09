import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{i as o,P as E,L as c,r as n,s as T,d as O,e as k}from"./samples-yp9wDTQL.js";import"./index-Bc2G9s8g.js";function d({data:s,previewedAt:N}){const A=s.fields.find(r=>o(r.value));return e.jsx(E,{label:"订阅消息",previewedAt:N,children:e.jsxs("div",{className:"ops-subscribe","data-testid":"subscribe-message",children:[e.jsxs("div",{className:"ops-subscribe__head",children:[e.jsx("span",{className:"ops-subscribe__badge",children:"订阅通知"}),e.jsx("h1",{className:"ops-subscribe__title","data-testid":"subscribe-title",children:s.title||"（标题为空）"})]}),e.jsx("dl",{className:"ops-subscribe__fields","data-testid":"subscribe-fields",children:s.fields.length===0?e.jsx("div",{className:"ops-subscribe__field ops-subscribe__field--empty",children:"（暂无字段）"}):s.fields.map((r,P)=>e.jsxs("div",{className:"ops-subscribe__field","data-testid":"subscribe-field",children:[e.jsx("dt",{className:"ops-subscribe__label","data-testid":"subscribe-label",children:r.label||"（未命名字段）"}),e.jsx("dd",{className:"ops-subscribe__value","data-testid":"subscribe-value",children:o(r.value)?e.jsx(c,{label:"立即报名"}):r.value?n(r.value):"—"})]},`field-${P}`))}),e.jsx("p",{className:"ops-subscribe__footer","data-testid":"subscribe-footer",children:s.footer?n(s.footer):"（无附言）"}),e.jsxs("div",{className:"ops-subscribe__actions",children:[A?null:e.jsx(c,{label:"立即报名"}),e.jsx(c,{label:"查看详情"})]})]})})}try{d.displayName="SubscribeMessagePreview",d.__docgenInfo={description:"WeChat subscribe-message card: one row per field, label plus value.",displayName:"SubscribeMessagePreview",props:{data:{defaultValue:null,description:"",name:"data",required:!0,type:{name:'{ channel: "subscribe_message"; title: string; fields: { value: string; label: string; }[]; footer: string; }'}},previewedAt:{defaultValue:null,description:"",name:"previewedAt",required:!1,type:{name:"string"}}}}}catch{}const l="2026-12-09 15:00",R={title:"Ops Preview/SubscribeMessagePreview",component:d,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"订阅消息卡片预览：逐字段展示 label 与值，底部附言与查看详情按钮。"}}}},a={args:{data:k,previewedAt:l}},i={name:"超长文本边界",args:{data:O,previewedAt:l}},t={name:"空字段边界",args:{data:T,previewedAt:l}};var p,b,u,m,g;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    data: subscribeMessageSample,
    previewedAt: STAMP
  }
}`,...(u=(b=a.parameters)==null?void 0:b.docs)==null?void 0:u.source},description:{story:"可读长文本：五个字段的报名成功通知。",...(g=(m=a.parameters)==null?void 0:m.docs)==null?void 0:g.description}}};var _,v,f,h,x;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: "超长文本边界",
  args: {
    data: subscribeMessageLong,
    previewedAt: STAMP
  }
}`,...(f=(v=i.parameters)==null?void 0:v.docs)==null?void 0:f.source},description:{story:"超长文本边界：长字段值、长标题与英文长词。",...(x=(h=i.parameters)==null?void 0:h.docs)==null?void 0:x.description}}};var y,j,w,S,M;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: "空字段边界",
  args: {
    data: subscribeMessageEmpty,
    previewedAt: STAMP
  }
}`,...(w=(j=t.parameters)==null?void 0:j.docs)==null?void 0:w.source},description:{story:"空字段边界：标题、字段数组与附言全为空。",...(M=(S=t.parameters)==null?void 0:S.docs)==null?void 0:M.description}}};const q=["ReadableCopy","OverflowStress","EmptyFields"];export{t as EmptyFields,i as OverflowStress,a as ReadableCopy,q as __namedExportsOrder,R as default};
