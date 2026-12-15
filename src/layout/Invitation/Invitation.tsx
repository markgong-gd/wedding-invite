import styled from '@emotion/styled';
import data from 'data.json';
import Host from '../Contact/Host.tsx';
import RoundButton from '@/components/RoundButton.tsx';
import { Caption, Paragraph } from '@/components/Text.tsx';

const Invitation = () => {
  const { greeting } = data;

  // 用 Google 日历的「添加事件」链接。国内微信里可能打不开，
  // 想换成 ics 文件或腾讯日历链接也可以，把 href 换掉就行。
  const [dateStr, place = ''] = greeting.eventDetail.split('\n');
  const m = dateStr.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  const ymd = m ? `${m[1]}${m[2].padStart(2, '0')}${m[3].padStart(2, '0')}` : '20270520';
  const start = `${ymd}T035800Z`;
  const end = `${ymd}T075800Z`;
  const calendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(data.greeting.title.replace(/\n/g, ' '))}` +
    `&dates=${start}/${end}` +
    `&details=${encodeURIComponent(greeting.message)}` +
    `&location=${encodeURIComponent(place)}`;

  return (
    <InvitationWrapper>
      <Paragraph>{greeting.message}</Paragraph>
      <Host />
      <Caption textAlign={'center'}>{greeting.eventDetail}</Caption>
      <RoundButton target="_blank" href={calendarUrl} rel="noreferrer">
        添加到日历
      </RoundButton>
    </InvitationWrapper>
  );
};

export default Invitation;

const InvitationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;
