import styled from '@emotion/styled';
import data from 'data.json';
import mainImg from '@/assets/images/05.jpg';

const Main = () => {
  const { greeting } = data;
  return (
    <Wrapper>
      <MainImg src={mainImg} />
      <MainTitle>{greeting.title}</MainTitle>
      <SubTitle>{greeting.eventDetail}</SubTitle>
      <ScrollHint>
        <span>上滑查看</span>
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" aria-hidden="true">
          <path
            d="M8 2v16M2 12l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </ScrollHint>
    </Wrapper>
  );
};

export default Main;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  justify-content: center;
`;

/* 一屏高度下主图必须让位给文字和底部按钮：用 vh 限定高度并 cover 裁切 */
const MainImg = styled.img`
  border-radius: 200px 200px 0 0;
  width: 86%;
  max-width: 420px;
  height: 46vh;
  max-height: 420px;
  object-fit: cover;
  object-position: center 28%;
  padding-top: 12px;
`;

const MainTitle = styled.p`
  font-family: HSSanTokki20-Regular, serif;
  font-size: clamp(1.5rem, 6.2vw, 2rem);
  color: #2f2120;
  line-height: 130%;
  white-space: pre-line;
  margin: 14px 0 0;
`;

const SubTitle = styled.p`
  font-size: clamp(0.9rem, 3.6vw, 1.05rem);
  color: #2f2120;
  line-height: 150%;
  white-space: pre-line;
  margin: 8px 0 0;
`;

const ScrollHint = styled.div`
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #b9a89e;
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  text-indent: 0.3em;
  animation: float 2s ease-in-out infinite;

  svg {
    color: #e88ca6;
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
      opacity: 0.5;
    }
    50% {
      transform: translateY(5px);
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
