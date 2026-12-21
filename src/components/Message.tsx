import { FC } from "react";
import ReactDOM from "react-dom/client";

// 定义消息类型
type MessageType = 'error';

interface IAlertSuccessProps {
  message: string;
  type: MessageType;
}

export const Alert: FC<IAlertSuccessProps> = ({ message = "" }) => <span>{message}</span>;

// 创建消息的通用函数
const createMessage = (message: string, type: MessageType) => {
  const container = document.createElement("div");
  container.role = "alert";
  
  container.setAttribute("aria-live", "assertive");
  container.className = "error-message";

  document.body.appendChild(container);
  const root = ReactDOM.createRoot(container);
  root.render(<Alert message={message} type={type} />);

  window.setTimeout(() => {
    root.unmount();
    container.remove();
  }, 4200);
};

export const messageApi = {
  error: (message: string) => createMessage(message, 'error')
};
