"use strict";(self.webpackChunk_rc_component_rate=self.webpackChunk_rc_component_rate||[]).push([[467],{38764:(function(v,n,e){e.r(n),e.d(n,{demos:function(){return E}});var d=e(74159),E={}}),28881:(function(v,n,e){var d;e.r(n),e.d(n,{demos:function(){return V}});var E=e(55420),M=e.n(E),L=e(98312),S=e.n(L),i=e(74159),W=e(33120),P=e(61222),u=e(66670),T=e(38411),s={};e.r(s),e.d(s,{default:function(){return W.A}});var p={};e.r(p),e.d(p,{Popup:function(){return P.z},default:function(){return P.A}});var V={"docs-demo-character-render-demo-characterrender":{component:i.memo(i.lazy(function(){return e.e(917).then(e.bind(e,92768))})),asset:{type:"BLOCK",id:"docs-demo-character-render-demo-characterrender",refAtomIds:[],dependencies:{"index.tsx":{type:"FILE",value:e(63682).A},"@rc-component/rate":{type:"NPM",value:"1.0.2"},"@rc-component/tooltip":{type:"NPM",value:"1.5.2"},react:{type:"NPM",value:"19.3.1"},"../../assets/index.less":{type:"FILE",value:e(63285).A}},entry:"index.tsx"},routeId:"docs/demo/characterRender",context:{"../../assets/index.less":T,"@rc-component/rate":s,"@rc-component/tooltip":p,"@rc-component/tooltip/assets/bootstrap_white.css":u,react:d||(d=e.t(i,2)),"/Users/jilin/projects/antd/rc-rate/assets/index.less":T},renderOpts:{compile:(function(){var A=S()(M()().mark(function z(){var x,Y=arguments;return M()().wrap(function(D){for(;;)switch(D.prev=D.next){case 0:return D.next=2,e.e(306).then(e.bind(e,12306));case 2:return D.abrupt("return",(x=D.sent).default.apply(x,Y));case 3:case"end":return D.stop()}},z)}));function N(){return A.apply(this,arguments)}return N})()}}}}),39076:(function(v,n,e){var d;e.r(n),e.d(n,{demos:function(){return T}});var E=e(55420),M=e.n(E),L=e(98312),S=e.n(L),i=e(74159),W=e(33120),P=e(38411),u={};e.r(u),e.d(u,{default:function(){return W.A}});var T={"docs-demo-simple-demo-simple":{component:i.memo(i.lazy(function(){return e.e(917).then(e.bind(e,73341))})),asset:{type:"BLOCK",id:"docs-demo-simple-demo-simple",refAtomIds:[],dependencies:{"index.tsx":{type:"FILE",value:e(42525).A},react:{type:"NPM",value:"19.3.1"},"@rc-component/rate":{type:"NPM",value:"1.0.2"},"../../assets/index.less":{type:"FILE",value:e(63285).A}},entry:"index.tsx"},routeId:"docs/demo/simple",context:{"../../assets/index.less":P,react:d||(d=e.t(i,2)),"@rc-component/rate":u,"/Users/jilin/projects/antd/rc-rate/assets/index.less":P},renderOpts:{compile:(function(){var s=S()(M()().mark(function V(){var A,N=arguments;return M()().wrap(function(x){for(;;)switch(x.prev=x.next){case 0:return x.next=2,e.e(306).then(e.bind(e,12306));case 2:return x.abrupt("return",(A=x.sent).default.apply(A,N));case 3:case"end":return x.stop()}},V)}));function p(){return s.apply(this,arguments)}return p})()}}}}),91106:(function(v,n,e){e.r(n),e.d(n,{demos:function(){return E}});var d=e(74159),E={}}),33120:(function(v,n,e){e.r(n),e.d(n,{A:function(){return Ee}});var d=e(1974),E=e.n(d),M=e(68328),L=e.n(M),S=e(11604),i=e.n(S),W=e(71640),P=e.n(W),u=e(93099),T=e(34164),s=e(74159),p=e(74848);function V(a,l){var r=a.disabled,o=a.prefixCls,_=a.character,O=a.characterRender,f=a.index,$=a.count,h=a.value,G=a.allowHalf,j=a.focused,X=a.onHover,w=a.onClick,J=function(b){X(b,f)},Z=function(b){w(b,f)},Q=function(b){b.keyCode===u.DD.ENTER&&w(b,f)},U=f+1,C=new Set([o]);h===0&&f===0&&j?C.add("".concat(o,"-focused")):G&&h+.5>=U&&h<U?(C.add("".concat(o,"-half")),C.add("".concat(o,"-active")),j&&C.add("".concat(o,"-focused"))):(U<=h?C.add("".concat(o,"-full")):C.add("".concat(o,"-zero")),U===h&&j&&C.add("".concat(o,"-focused")));var I=typeof _=="function"?_(a):_,K=(0,p.jsx)("li",{className:(0,T.$)(Array.from(C)),ref:l,children:(0,p.jsxs)("div",{onClick:r?null:Z,onKeyDown:r?null:Q,onMouseMove:r?null:J,role:"radio","aria-checked":h>f?"true":"false","aria-posinset":f+1,"aria-setsize":$,tabIndex:r?-1:0,children:[(0,p.jsx)("div",{className:"".concat(o,"-first"),children:I}),(0,p.jsx)("div",{className:"".concat(o,"-second"),children:I})]})});return O&&(K=O(K,a)),K}var A=s.forwardRef(V);function N(){var a=s.useRef({});function l(o){return a.current[o]}function r(o){return function(_){a.current[o]=_}}return[l,r]}function z(a){var l=a.pageXOffset,r="scrollLeft";if(typeof l!="number"){var o=a.document;l=o.documentElement[r],typeof l!="number"&&(l=o.body[r])}return l}function x(a){var l,r,o=a.ownerDocument,_=o.body,O=o&&o.documentElement,f=a.getBoundingClientRect();return l=f.left,r=f.top,l-=O.clientLeft||_.clientLeft||0,r-=O.clientTop||_.clientTop||0,{left:l,top:r}}function Y(a){var l=x(a),r=a.ownerDocument,o=r.defaultView||r.parentWindow;return l.left+=z(o),l.left}var re=["prefixCls","className","defaultValue","value","count","allowHalf","allowClear","keyboard","character","characterRender","disabled","direction","tabIndex","autoFocus","onHoverChange","onChange","onFocus","onBlur","onKeyDown","onMouseLeave"];function D(a,l){var r=a.prefixCls,o=r===void 0?"rc-rate":r,_=a.className,O=a.defaultValue,f=a.value,$=a.count,h=$===void 0?5:$,G=a.allowHalf,j=G===void 0?!1:G,X=a.allowClear,w=X===void 0?!0:X,J=a.keyboard,Z=J===void 0?!0:J,Q=a.character,U=Q===void 0?"\u2605":Q,C=a.characterRender,I=a.disabled,K=a.direction,H=K===void 0?"ltr":K,b=a.tabIndex,_e=b===void 0?0:b,Ce=a.autoFocus,B=a.onHoverChange,k=a.onChange,q=a.onFocus,ee=a.onBlur,ae=a.onKeyDown,ne=a.onMouseLeave,Re=P()(a,re),be=N(),le=i()(be,2),De=le[0],Me=le[1],te=s.useRef(null),de=function(){if(!I){var t;(t=te.current)===null||t===void 0||t.focus()}};s.useImperativeHandle(l,function(){return{focus:de,blur:function(){if(!I){var t;(t=te.current)===null||t===void 0||t.blur()}}}});var Pe=(0,u.PW)(O||0,f),ce=i()(Pe,2),R=ce[0],Te=ce[1],Oe=(0,u.PW)(null),ue=i()(Oe,2),je=ue[0],oe=ue[1],se=function(t,y){var c=H==="rtl",m=t+1;if(j){var xe=De(t),he=Y(xe),ge=xe.clientWidth;(c&&y-he>ge/2||!c&&y-he<ge/2)&&(m-=.5)}return m},F=function(t){Te(t),k==null||k(t)},Le=s.useState(!1),ie=i()(Le,2),Ae=ie[0],Ie=ie[1],Ue=function(){Ie(!0),q==null||q()},Ke=function(){Ie(!1),ee==null||ee()},He=s.useState(null),ve=i()(He,2),pe=ve[0],fe=ve[1],Be=function(t,y){var c=se(y,t.pageX);c!==je&&(fe(c),oe(null)),B==null||B(c)},me=function(t){I||(fe(null),oe(null),B==null||B(void 0)),t&&(ne==null||ne(t))},Se=function(t,y){var c=se(y,t.pageX),m=!1;w&&(m=c===R),me(),F(m?0:c),oe(m?c:null)},We=function(t){var y=t.keyCode,c=H==="rtl",m=j?.5:1;Z&&(y===u.DD.RIGHT&&R<h&&!c?(F(R+m),t.preventDefault()):y===u.DD.LEFT&&R>0&&!c||y===u.DD.RIGHT&&R>0&&c?(F(R-m),t.preventDefault()):y===u.DD.LEFT&&R<h&&c&&(F(R+m),t.preventDefault())),ae==null||ae(t)};s.useEffect(function(){Ce&&!I&&de()},[]);var Ve=new Array(h).fill(0).map(function(g,t){return(0,p.jsx)(A,{ref:Me(t),index:t,count:h,disabled:I,prefixCls:"".concat(o,"-star"),allowHalf:j,value:pe===null?R:pe,onClick:Se,onHover:Be,character:U,characterRender:C,focused:Ae},g||t)}),Ne=(0,T.$)(o,_,L()(L()({},"".concat(o,"-disabled"),I),"".concat(o,"-rtl"),H==="rtl"));return(0,p.jsx)("ul",E()(E()({className:Ne,onMouseLeave:me,tabIndex:I?-1:_e,onFocus:I?null:Ue,onBlur:I?null:Ke,onKeyDown:I?null:We,ref:te},(0,u.KE)(Re,{aria:!0,data:!0,attr:!0})),{},{children:Ve}))}var ye=s.forwardRef(D),Ee=ye}),38411:(function(v,n,e){e.r(n)}),77028:(function(v,n,e){e.r(n);const d=[{value:"2020-11-17",paraId:0,tocIndex:1},{value:"fix: character type ",paraId:1,tocIndex:1},{value:"#102",paraId:1,tocIndex:1},{value:"2020-11-02",paraId:2,tocIndex:2},{value:"Update devDependencies include np/typescript/rc-tooltip",paraId:3,tocIndex:2},{value:"Add peerDependencies ",paraId:3,tocIndex:2},{value:"#97",paraId:3,tocIndex:2},{value:"2020-06-15",paraId:4,tocIndex:3},{value:"fix: improve defaultvalue more than half ",paraId:5,tocIndex:3},{value:"#86",paraId:5,tocIndex:3},{value:"fix: star tabindex when disabled ",paraId:6,tocIndex:3},{value:"#87",paraId:6,tocIndex:3},{value:"2020-06-12",paraId:7,tocIndex:4},{value:"feat: character support props ",paraId:8,tocIndex:4},{value:"#85",paraId:8,tocIndex:4},{value:"2020-06-10",paraId:9,tocIndex:5},{value:"feat: expand character ",paraId:10,tocIndex:5},{value:"#84",paraId:10,tocIndex:5},{value:"2020-05-29",paraId:11,tocIndex:6},{value:"\u{1F199} upgrade rc-util to 5.x",paraId:12,tocIndex:6},{value:"2020-04-16",paraId:13,tocIndex:7},{value:"feat: add direction rtl ",paraId:14,tocIndex:7},{value:"#80",paraId:14,tocIndex:7},{value:"chore: use father ",paraId:14,tocIndex:7},{value:"#81",paraId:14,tocIndex:7},{value:"Better accessibility support.",paraId:15,tocIndex:8},{value:"Add allowClear support.",paraId:16,tocIndex:9},{value:"Add keyboard support.",paraId:17,tocIndex:10},{value:"Add focus() blur() and autoFocus.",paraId:17,tocIndex:10},{value:"Fix typo ",paraId:18,tocIndex:11},{value:"charactor",paraId:18,tocIndex:11},{value:" to ",paraId:18,tocIndex:11},{value:"character",paraId:18,tocIndex:11},{value:".",paraId:18,tocIndex:11},{value:"Add ",paraId:19,tocIndex:12},{value:"character",paraId:19,tocIndex:12},{value:".",paraId:19,tocIndex:12},{value:"Add ",paraId:19,tocIndex:12},{value:"className",paraId:19,tocIndex:12},{value:".",paraId:19,tocIndex:12},{value:"Add ",paraId:19,tocIndex:12},{value:"onHoverChange(value)",paraId:19,tocIndex:12},{value:".",paraId:19,tocIndex:12}];e.d(n,["texts",0,d])}),1045:(function(v,n,e){e.r(n);const d=[];e.d(n,["texts",0,d])}),47340:(function(v,n,e){e.r(n);const d=[];e.d(n,["texts",0,d])}),38158:(function(v,n,e){e.r(n);const d=[{value:`
  `,paraId:0},{value:`
  `,paraId:0},{value:" Part of the Ant Design ecosystem.",paraId:1,tocIndex:0},{value:`
  `,paraId:0},{value:"\u{1F4E6} \u2B50 Accessible React rating component with half-star and keyboard support.",paraId:2,tocIndex:0},{value:`
  `,paraId:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
    `,paraId:3,tocIndex:0},{value:`
  `,paraId:3,tocIndex:0},{value:"English | ",paraId:4},{value:"\u7B80\u4F53\u4E2D\u6587",paraId:5},{value:"Controlled and uncontrolled rating values.",paraId:6,tocIndex:1},{value:"Half-star selection, custom characters, and custom character rendering.",paraId:6,tocIndex:1},{value:"Keyboard interaction, focus/blur methods, disabled state, and RTL support.",paraId:6,tocIndex:1},{value:"TypeScript definitions for props and imperative refs.",paraId:6,tocIndex:1},{value:`npm install @rc-component/rate
`,paraId:7,tocIndex:2},{value:`import Rate from '@rc-component/rate';
export default () => <Rate defaultValue={2.5} allowHalf />;
`,paraId:8,tocIndex:3},{value:`import Rate from '@rc-component/rate';
export default () => (
  <Rate
    count={5}
    defaultValue={3}
    character={({ index }) => index + 1}
    onChange={(value) => {
      console.log('selected', value);
    }}
  />
);
`,paraId:9,tocIndex:3},{value:"Run the local dumi site:",paraId:10,tocIndex:4},{value:`npm install
npm start
`,paraId:11,tocIndex:4},{value:"Then open ",paraId:12,tocIndex:4},{value:"http://localhost:8000",paraId:12,tocIndex:4},{value:".",paraId:12,tocIndex:4},{value:"Name",paraId:13,tocIndex:6},{value:"Type",paraId:13,tocIndex:6},{value:"Default",paraId:13,tocIndex:6},{value:"Description",paraId:13,tocIndex:6},{value:"allowClear",paraId:13,tocIndex:6},{value:"boolean",paraId:13,tocIndex:6},{value:"true",paraId:13,tocIndex:6},{value:"Clear the value when clicking the selected item again.",paraId:13,tocIndex:6},{value:"allowHalf",paraId:13,tocIndex:6},{value:"boolean",paraId:13,tocIndex:6},{value:"false",paraId:13,tocIndex:6},{value:"Enable half item selection.",paraId:13,tocIndex:6},{value:"autoFocus",paraId:13,tocIndex:6},{value:"boolean",paraId:13,tocIndex:6},{value:"false",paraId:13,tocIndex:6},{value:"Focus the rating on mount.",paraId:13,tocIndex:6},{value:"character",paraId:13,tocIndex:6},{value:"ReactNode | (props: StarProps) => ReactNode",paraId:13,tocIndex:6},{value:"'\u2605'",paraId:13,tocIndex:6},{value:"Custom character for each item.",paraId:13,tocIndex:6},{value:"characterRender",paraId:13,tocIndex:6},{value:"(origin: ReactElement, props: StarProps) => ReactNode",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Custom renderer for each item.",paraId:13,tocIndex:6},{value:"className",paraId:13,tocIndex:6},{value:"string",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Additional class name.",paraId:13,tocIndex:6},{value:"count",paraId:13,tocIndex:6},{value:"number",paraId:13,tocIndex:6},{value:"5",paraId:13,tocIndex:6},{value:"Number of rating items.",paraId:13,tocIndex:6},{value:"defaultValue",paraId:13,tocIndex:6},{value:"number",paraId:13,tocIndex:6},{value:"0",paraId:13,tocIndex:6},{value:"Initial uncontrolled value.",paraId:13,tocIndex:6},{value:"direction",paraId:13,tocIndex:6},{value:"string",paraId:13,tocIndex:6},{value:"'ltr'",paraId:13,tocIndex:6},{value:"Layout direction. Use ",paraId:13,tocIndex:6},{value:"'rtl'",paraId:13,tocIndex:6},{value:" for right-to-left display.",paraId:13,tocIndex:6},{value:"disabled",paraId:13,tocIndex:6},{value:"boolean",paraId:13,tocIndex:6},{value:"false",paraId:13,tocIndex:6},{value:"Disable interaction.",paraId:13,tocIndex:6},{value:"id",paraId:13,tocIndex:6},{value:"string",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Root element id.",paraId:13,tocIndex:6},{value:"keyboard",paraId:13,tocIndex:6},{value:"boolean",paraId:13,tocIndex:6},{value:"true",paraId:13,tocIndex:6},{value:"Enable keyboard control.",paraId:13,tocIndex:6},{value:"prefixCls",paraId:13,tocIndex:6},{value:"string",paraId:13,tocIndex:6},{value:"'rc-rate'",paraId:13,tocIndex:6},{value:"Prefix class name.",paraId:13,tocIndex:6},{value:"style",paraId:13,tocIndex:6},{value:"React.CSSProperties",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Root style.",paraId:13,tocIndex:6},{value:"tabIndex",paraId:13,tocIndex:6},{value:"number",paraId:13,tocIndex:6},{value:"0",paraId:13,tocIndex:6},{value:"Root tab index.",paraId:13,tocIndex:6},{value:"value",paraId:13,tocIndex:6},{value:"number",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Controlled value.",paraId:13,tocIndex:6},{value:"onBlur",paraId:13,tocIndex:6},{value:"() => void",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Blur callback.",paraId:13,tocIndex:6},{value:"onChange",paraId:13,tocIndex:6},{value:"(value: number) => void",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Value change callback.",paraId:13,tocIndex:6},{value:"onFocus",paraId:13,tocIndex:6},{value:"() => void",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Focus callback.",paraId:13,tocIndex:6},{value:"onHoverChange",paraId:13,tocIndex:6},{value:"(value: number) => void",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Hover value callback.",paraId:13,tocIndex:6},{value:"onKeyDown",paraId:13,tocIndex:6},{value:"React.KeyboardEventHandler<HTMLUListElement>",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Keydown callback.",paraId:13,tocIndex:6},{value:"onMouseEnter",paraId:13,tocIndex:6},{value:"React.MouseEventHandler<HTMLUListElement>",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Mouse enter callback.",paraId:13,tocIndex:6},{value:"onMouseLeave",paraId:13,tocIndex:6},{value:"React.MouseEventHandler<HTMLUListElement>",paraId:13,tocIndex:6},{value:"-",paraId:13,tocIndex:6},{value:"Mouse leave callback.",paraId:13,tocIndex:6},{value:"Name",paraId:14,tocIndex:7},{value:"Type",paraId:14,tocIndex:7},{value:"Description",paraId:14,tocIndex:7},{value:"blur",paraId:14,tocIndex:7},{value:"() => void",paraId:14,tocIndex:7},{value:"Remove focus from the rating.",paraId:14,tocIndex:7},{value:"focus",paraId:14,tocIndex:7},{value:"() => void",paraId:14,tocIndex:7},{value:"Focus the rating.",paraId:14,tocIndex:7},{value:`npm install
npm start
npm test
npm run tsc
npm run compile
npm run build
`,paraId:15,tocIndex:8},{value:"The dumi site runs at ",paraId:16,tocIndex:8},{value:"http://localhost:8000",paraId:16,tocIndex:8},{value:" by default.",paraId:16,tocIndex:8},{value:`npm run prepublishOnly
`,paraId:17,tocIndex:9},{value:"The release flow is handled by ",paraId:18,tocIndex:9},{value:"@rc-component/np",paraId:18,tocIndex:9},{value:" through the ",paraId:18,tocIndex:9},{value:"rc-np",paraId:18,tocIndex:9},{value:" command after the package build.",paraId:18,tocIndex:9},{value:"@rc-component/rate is released under the ",paraId:19,tocIndex:10},{value:"MIT",paraId:20,tocIndex:10},{value:" license.",paraId:19,tocIndex:10}];e.d(n,["texts",0,d])}),63285:(function(v,n){n.A=`@rate-prefix-cls: rc-rate;
@rate-star-color: #f5a623;
@font-size-base: 13px;

.@{rate-prefix-cls} {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 18px;
  display: inline-block;
  vertical-align: middle;
  font-weight: normal;
  font-style: normal;
  outline: none;

  &-rtl {
    direction: rtl;
  }

  &-disabled &-star {
    cursor: default;
    &:before,
    &-content:before {
      cursor: default;
    }
    &:hover {
      transform: scale(1);
    }
  }

  &-star {
    margin: 0;
    padding: 0;
    display: inline-block;
    margin-right: 8px;
    position: relative;
    transition: all .3s;
    color: #e9e9e9;
    cursor: pointer;
    line-height: 1.5;

    .@{rate-prefix-cls}-rtl & {
      margin-right: 0;
      margin-left: 8px;
      float: right;
    }

    &-first,
    &-second {
      transition: all .3s;
    }

    &-focused, &:hover {
      transform: scale(1.1);
    }

    &-first {
      position: absolute;
      left: 0;
      top: 0;
      width: 50%;
      height: 100%;
      overflow: hidden;
      opacity: 0;

      .@{rate-prefix-cls}-rtl & {
        right: 0;
        left: auto;
      }
    }

    &-half &-first,
    &-half &-second {
      opacity: 1;
    }

    &-half &-first,
    &-full &-second {
      color: @rate-star-color;
    }

    &-half:hover &-first,
    &-full:hover &-second {
      color: tint(@rate-star-color,30%);
    }
  }
}

@icon-url: "//at.alicdn.com/t/font_r5u29ls31bgldi";

@font-face {
  font-family: 'anticon';
  src: url('@{icon-url}.eot'); /* IE9*/
  src: url('@{icon-url}.eot?#iefix') format('embedded-opentype'), /* IE6-IE8 */ url('@{icon-url}.woff') format('woff'), /* chrome\u3001firefox */ url('@{icon-url}.ttf') format('truetype'), /* chrome\u3001firefox\u3001opera\u3001Safari, Android, iOS 4.2+*/ url('@{icon-url}.svg#iconfont') format('svg'); /* iOS 4.1- */
}

.anticon {
  font-style: normal;
  vertical-align: baseline;
  text-align: center;
  text-transform: none;
  line-height: 1;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  &:before {
    display: block;
    font-family: "anticon" !important;
  }
}

.anticon-star:before { content: "\\e660"; };
`}),63682:(function(v,n){n.A=`/* eslint no-console: 0 */
import Rate from '@rc-component/rate';
import Tooltip from '@rc-component/tooltip';
import '@rc-component/tooltip/assets/bootstrap_white.css';
import React from 'react';
import '../../assets/index.less';

export default () => (
  <div style={{ margin: 100 }}>
    <Rate
      defaultValue={3}
      characterRender={(node, props) => (
        <Tooltip placement="top" overlay={props.index}>
          {node}
        </Tooltip>
      )}
    />
  </div>
);
`}),42525:(function(v,n){n.A=`/* eslint no-console: 0 */
import React from 'react';
import Rate from '@rc-component/rate';
import '../../assets/index.less';

function onChange(v: number) {
  console.log('selected star', v);
}

export default () => (
  <div style={{ margin: 50 }}>
    <h2>Base</h2>
    <Rate
      defaultValue={2.5}
      onChange={onChange}
      style={{ fontSize: 40 }}
      allowHalf
      allowClear={false}
    />
    <br />
    <Rate
      defaultValue={2.5}
      onChange={onChange}
      style={{ fontSize: 50, marginTop: 24 }}
      allowHalf
      character="$"
    />
    <br />
    <Rate
      defaultValue={1}
      onChange={onChange}
      style={{ fontSize: 50, marginTop: 24 }}
      character={({ index }) => {
        return index + 1;
      }}
    />
    <br />
    <Rate
      defaultValue={2.5}
      onChange={onChange}
      style={{ fontSize: 50, marginTop: 24 }}
      allowHalf
      character={<i className="anticon anticon-star" />}
    />
    <h2>Disabled</h2>
    <Rate
      defaultValue={2}
      onChange={onChange}
      disabled
      style={{ fontSize: 50, marginTop: 24 }}
      character={<i className="anticon anticon-star" />}
    />
    <h2>RTL</h2>
    <Rate
      defaultValue={1}
      direction="rtl"
      onChange={onChange}
      allowHalf
      style={{ fontSize: 50, marginTop: 24 }}
      character={<i className="anticon anticon-star" />}
    />
  </div>
);
`})}]);
