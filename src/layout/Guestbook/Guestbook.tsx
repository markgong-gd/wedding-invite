import styled from '@emotion/styled';
import CommentForm from './CommentForm.tsx';
import { Heading2 } from '@/components/Text.tsx';

const Guestbook = () => {
  return (
    <GuestBookWrapper>
      <Heading2>
        写下你的祝福吧。
        <br />
        我们会一条条亲自看完。
      </Heading2>
      <CommentForm />
      <Hint>写好后点上面的按钮复制，去微信里粘贴发给新人即可。</Hint>
    </GuestBookWrapper>
  );
};

export default Guestbook;

const GuestBookWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 50px;
`;

const Hint = styled.p`
  font-size: 0.78rem;
  color: #a39a92;
  margin: 6px 10px 0;
  line-height: 1.8;
`;
