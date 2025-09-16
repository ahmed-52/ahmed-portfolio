import { useState, useEffect } from "react";
import { useRef } from "react";
const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: 'Welcome to Ahmed\'s Portfolio Terminal' },
    { type: 'output', text: 'Type "help" for available commands' },
    { type: 'prompt', text: '' }
  ]);
  const inputRef = useRef(null);

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const args = trimmedCmd.split(' ');
    const command = args[0];
    const target = args[1];

    let output = [];

    switch (command) {
      case 'help':
        output = [
          'Available commands:',
          '  ls          - List all sections and files',
          '  cd [section] - Navigate to a section',
          '  clear       - Clear terminal',
          '  help        - Show this help message',
          '',
          'Examples:',
          '  cd works',
          '  cd experience'
        ];
        break;
      
      case 'ls':
        output = [
          'Sections:',
          '  works/',
          '  experience/',
          '  skills/',
          '  contact/',
          '',
          'Files:',
          '  ahmed_resume.pdf'
        ];
        break;
      
      case 'cd':
        if (target) {
          const sections = ['works', 'experience', 'skills', 'contact'];
          if (sections.includes(target)) {
            document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
            output = [`Navigating to ${target}...`];
          } else {
            output = [`cd: ${target}: No such section`];
          }
        } else {
          output = ['cd: missing argument'];
        }
        break;
      
      case 'clear':
        setHistory([
          { type: 'output', text: 'Welcome to Ahmed\'s Portfolio Terminal' },
          { type: 'output', text: 'Type "help" for available commands' },
          { type: 'prompt', text: '' }
        ]);
        setInput('');
        return;
      
      case '':
        break;
      
      default:
        output = [`${command}: command not found. Type "help" for available commands`];
    }

    if (cmd.trim()) {
      const newHistory = [...history.slice(0, -1)];
      newHistory.push({ type: 'command', text: cmd });
      if (output.length > 0) {
        output.forEach(line => {
          newHistory.push({ type: 'output', text: line });
        });
      }
      newHistory.push({ type: 'prompt', text: '' });
      setHistory(newHistory);
    }
    
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [history]);

  return (
    <div 
      className="bg-gray-900 rounded-lg shadow-2xl overflow-hidden cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Header */}
      <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="ml-2 text-gray-400 text-xs">ahmed@portfolio:~</span>
      </div>
      
      {/* Terminal Content */}
      <div className="p-6 font-mono text-sm h-96 overflow-y-auto">
        {history.map((item, index) => (
          <div key={index} className="mb-1">
            {item.type === 'command' && (
              <div className="text-green-400">$ {item.text}</div>
            )}
            {item.type === 'output' && (
              <div className="text-gray-300 whitespace-pre-wrap">{item.text}</div>
            )}
            {item.type === 'prompt' && index === history.length - 1 && (
              <div className="flex items-center text-green-400">
                $ 
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="ml-2 bg-transparent outline-none text-gray-300 flex-1"
                  autoFocus
                />
                <span className="w-2 h-4 bg-green-400 animate-pulse ml-1"></span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Terminal