import React, { useState } from 'react';

const CopyButton: React.FC<{ value: string; label?: string }> = ({
  value,
  label = 'Copy',
}) => {
  const [text, setText] = useState(label);
  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setText('Copied');
    } catch {
      setText('Press Ctrl+C');
    }
    setTimeout(() => setText(label), 1600);
  };
  return (
    <button type="button" className="copy" onClick={onClick}>
      {text}
    </button>
  );
};

export default CopyButton;
