import { Heading1 } from '@/components/Text.tsx';
import Wrapper from '@/components/Wrapper.tsx';
import Account from '@/layout/Account/Account.tsx';
import Container from '@/layout/Container.tsx';
import FloatingBar from '@/layout/FloatingBar/FloatingBar.tsx';
import GalleryWrap from '@/layout/Gallery/GalleryWrap.tsx';
import Guestbook from '@/layout/Guestbook/Guestbook.tsx';
import Invitation from '@/layout/Invitation/Invitation.tsx';
import Location from '@/layout/Location/Location.tsx';
import Main from '@/layout/Main/Main.tsx';
import ScrollPages from '@/layout/ScrollPages.tsx';

function App() {
  return (
    <Container>
      <ScrollPages>
        <Wrapper>
          <Main />
        </Wrapper>
        <Wrapper>
          <Heading1>诚邀</Heading1>
          <Invitation />
        </Wrapper>
        <Wrapper>
          <Heading1>相册</Heading1>
          <GalleryWrap />
        </Wrapper>
        <Wrapper>
          <Heading1>礼金</Heading1>
          <Account />
        </Wrapper>
        <Wrapper>
          <Heading1>婚礼地点</Heading1>
          <Location />
        </Wrapper>
        <Wrapper>
          <Heading1>写给我们</Heading1>
          <Guestbook />
        </Wrapper>
      </ScrollPages>

      <FloatingBar />
    </Container>
  );
}

export default App;
