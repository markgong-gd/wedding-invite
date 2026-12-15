import { ReactNode } from 'react';
import styled from '@emotion/styled';

type Props = {
  children: ReactNode;
};

/**
 * 每一屏：占满一屏（容器内高度），内容居中。
 *
 * 原来 6 个板块是一长条堆叠，现在每个板块是一页，
 * 滚动时会一屏一屏地吸附。内容多的页（相册、礼金）允许页内滚动，
 * 不会把照片或者文字裁掉。
 *
 * 入场动画由 ScrollPages 在滚动时给 [data-panel] 加 is-in 类触发，
 * 这里只负责结构和样式（避免每个面板各自挂一个 IntersectionObserver）。
 */
const Wrapper = ({ children }: Props) => {
  return (
    <Page data-panel>
      <Inner>{children}</Inner>
    </Page>
  );
};

export default Wrapper;

const Page = styled.section`
  height: 100%;
  min-height: 100%;
  box-sizing: border-box;
  padding: 18px 20px 76px;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: flex-start;
  color: #222;
  width: 100%;
  max-width: 100%;
  overflow-y: auto;
  scroll-snap-align: start;
  scroll-snap-stop: always;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Inner = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* margin:auto 比 justify-content:center 安全：内容超出时从顶部排，不会被裁掉开头 */
  margin-block: auto;
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);

  .is-in > & {
    opacity: 1;
    transform: none;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;
