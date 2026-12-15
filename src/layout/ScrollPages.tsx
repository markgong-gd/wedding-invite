import { ReactNode, useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';

type Props = {
  children: ReactNode;
};

/**
 * 一屏一屏的滑动容器（纵向 scroll-snap）。
 *
 * 为什么用 CSS scroll-snap 而不是 JS 监听 wheel/touch 手动翻页：
 *  - 微信内置浏览器里 JS 翻页容易和页面自带的橡皮筋滚动打架，出现「滑不动」；
 *  - snap 用原生滚动，惯性、回弹、iOS 的滚动条都是系统行为，最稳。
 *
 * 每屏是 [data-panel] 元素，由 Wrapper 组件渲染。
 */
const ScrollPages = ({ children }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
    setCount(panels.length);

    /**
     * 入场动画和当前页高亮都用几何判断，而不是 IntersectionObserver。
     * 原因：微信里滚动容器 + snap 时 IO 的回调节奏不稳（有时要等一帧才触发），
     * 直接按 scrollTop 算「哪一页最接近视口顶部」更可控，也能顺手提前触发下一屏的淡入。
     */
    const update = () => {
      const top = root.scrollTop;
      const h = root.clientHeight || 1;
      let current = 0;

      panels.forEach((p, i) => {
        // 进入视口 20% 就播动画；超过一半算当前页
        const enter = Math.max(0, top - i * h);
        if (enter < h * 0.8) p.classList.add('is-in');
        if (Math.abs(p.offsetTop - top) < h / 2) current = i;
      });

      setActive(current);
      // 保证第一屏一定可见（部分浏览器首帧没有 scroll 事件）
      panels[0]?.classList.add('is-in');
    };

    update();
    root.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      root.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // 桌面预览：上下键 / PageUp/PageDown 翻页
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const go = (dir: 1 | -1) => {
      const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
      const next = panels[active + dir];
      next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        go(-1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const jump = (i: number) => {
    ref.current
      ?.querySelectorAll<HTMLElement>('[data-panel]')[i]
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Scroller ref={ref}>
      {children}

      {count > 1 && (
        <Dots aria-hidden="true">
          {Array.from({ length: count }).map((_, i) => (
            <Dot key={i} active={i === active} onClick={() => jump(i)} />
          ))}
        </Dots>
      )}
    </Scroller>
  );
};

export default ScrollPages;

const Scroller = styled.div`
  height: 100%;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  /* 不要全局 smooth：会让 scrollIntoView / 手指翻页互相打架，
     需要平滑滚动的地方单独写 behavior:'smooth' */
  scroll-behavior: auto;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Dots = styled.div`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 30;
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const Dot = styled.button<{ active: boolean }>`
  width: 6px;
  height: 6px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: ${(p) => (p.active ? '#e88ca6' : 'rgba(47, 33, 32, 0.16)')};
  transition:
    background 0.25s ease,
    transform 0.25s ease;
  transform: ${(p) => (p.active ? 'scale(1.35)' : 'none')};
`;
