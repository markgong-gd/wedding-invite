import { useState } from 'react';
import styled from '@emotion/styled';

/**
 * 这个请帖是纯静态站点，没有后端，所以「祝福」不会自动存进数据库。
 * 这里做成：填好后一键复制成一段话，粘贴到微信里发给新人。
 * 如果以后要收集到表格，可以接 Firebase / 腾讯云开发，见 README。
 */
const CommentForm = () => {
  const [name, setName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert('请先写下名字和祝福 🥹');
      return;
    }

    const text = `【婚礼祝福】\n${name.trim()}：${message.trim()}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      alert('祝福已复制，去微信里粘贴发给新人吧 💌');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('复制失败，请长按输入框手动复制 🥲');
    }
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <NameInput
        placeholder="你的名字"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <MessageInput
        placeholder="想对我们说的话"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <SubmitButton type="submit">{copied ? '已复制，去微信粘贴' : '复制祝福，发给新人'}</SubmitButton>
    </FormWrapper>
  );
};

const FormWrapper = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: visible;
  align-items: center;
`;

const NameInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  border-radius: 4px;
  padding: 4px;
  font-size: 1rem;
  line-height: 1;
  outline: none;
  border: 1px solid #ccc;
  font-family: inherit;
  font-weight: 300;
`;

const MessageInput = styled.textarea`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border-radius: 4px;
  padding: 4px;
  font-size: 1rem;
  line-height: 1.5;
  outline: none;
  border: 1px solid #ccc;
  resize: none;
  font-family: inherit;
  font-weight: 300;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 1rem;
  line-height: 1.5;
  border: 1px solid lightgray;
  background-color: white;
  font-family: inherit;
  font-weight: inherit;
  color: inherit;
`;
export default CommentForm;
