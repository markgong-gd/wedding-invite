import styled from '@emotion/styled';

/**
 * 外层画框。
 *
 * 原来这个容器高度随内容走（一长条）；现在改成：
 *  - 高度锁死为视口高度，内部由 Scroller 做一屏一屏的滚动；
 *  - 边框图（background.png）仍然保留，所以视觉不变；
 *  - 用 100dvh 而不是 100vh，避免 iOS/微信里地址栏把底部内容盖住。
 */
const Container = styled.div`
  border: 30px solid transparent; /* 边框初始值 */
  border-image-source: url('background.png'); /* 边框图片路径 */
  border-image-slice: 30% 49%; /* 边框图片裁切 */
  border-image-width: 280px; /* 边框图片宽度 */
  background-color: #ffffff;
  width: 85vw;
  height: 100dvh;
  /* 边框是 30px，必须 border-box，否则总高 100dvh+60px 会把 body 也撑出滚动 */
  box-sizing: border-box;
  margin: 0 auto;
  overflow: hidden;

  @media screen and (min-width: 500px) {
    width: 500px;
  }
`;
export default Container;
