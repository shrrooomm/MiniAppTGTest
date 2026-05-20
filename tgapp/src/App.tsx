import { useState } from 'react';

function App() {
  window.Telegram?.WebApp?.ready();

  const user = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const theme = window.Telegram?.WebApp?.themeParams;

  const [buttonText, setButtonText] = useState('Нажми меня!');

  // Цвета из темы Telegram
  const bgColor = theme?.bg_color || '#ffffff';
  const textColor = theme?.text_color || '#0a0a0a';
  const buttonColor = theme?.button_color || '#3b82f6';
  const buttonTextColor = theme?.button_text_color || '#ffffff';
  // const linkColor = theme?.link_color || '#06b6d4';
  // const hintColor = theme?.hint_color || '#6b7280';

  return (
    <div style = 
    {{
      backgroundColor: bgColor,
      color: textColor,
      minHeight: '100vh'
    }}
      className = "p-4 flex flex-col items-center justify-center gap-6">
      <div className = "text-xl border p-10 text-center">
        Hello, {user?.first_name}!
      </div>
      <button 
      onClick={() => setButtonText('Не нажимай меня!')}
      style = {{backgroundColor: buttonColor, color: buttonTextColor, padding: '10px 20px', borderRadius: '8px'}}>
        {buttonText}
      </button>
    </div>
  )
}

export default App
