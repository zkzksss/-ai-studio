import React, { useMemo, useState } from 'react';

type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'task'; text: string; checked: boolean; id: string }
  | { type: 'bullet'; text: string }
  | { type: 'numbered'; text: string; order: number }
  | { type: 'quote'; text: string }
  | { type: 'code'; text: string; language?: string };

interface MarkdownStudioProps {
  onBack: () => void;
}

const sampleMarkdown = `# 产品需求文档：冥想应用

## 目标用户
- [ ] 新手用户（每天 10 分钟）
- [x] 有冥想经验用户（可自定义课程）

## 核心功能
1. 首页推荐今日练习
2. 课程列表支持筛选
3. 练习完成后展示统计

> 目标是提升 7 日留存率。

### 交互细节
- 顶部显示当前连续打卡天数
- 支持深色模式

\`\`\`ts
const streakDays = 7;
console.log('连续打卡', streakDays);
\`\`\``;

const parseMarkdown = (markdown: string): Block[] => {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let codeLanguage = '';
  let numberedIndex = 1;

  const flushCode = () => {
    if (codeBuffer.length > 0) {
      blocks.push({ type: 'code', text: codeBuffer.join('\n'), language: codeLanguage || undefined });
      codeBuffer = [];
      codeLanguage = '';
    }
  };

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLanguage = trimmed.replace('```', '').trim();
      } else {
        flushCode();
        inCodeBlock = false;
      }
      return;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      return;
    }

    if (!trimmed) {
      numberedIndex = 1;
      return;
    }

    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      numberedIndex = 1;
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2],
      });
      return;
    }

    const taskMatch = /^- \[( |x|X)\]\s+(.+)$/.exec(trimmed);
    if (taskMatch) {
      blocks.push({
        type: 'task',
        checked: taskMatch[1].toLowerCase() === 'x',
        text: taskMatch[2],
        id: `task-${blocks.length}-${taskMatch[2].slice(0, 8)}`,
      });
      return;
    }

    const bulletMatch = /^[-*]\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      blocks.push({ type: 'bullet', text: bulletMatch[1] });
      return;
    }

    const numberedMatch = /^(\d+)\.\s+(.+)$/.exec(trimmed);
    if (numberedMatch) {
      blocks.push({ type: 'numbered', text: numberedMatch[2], order: Number(numberedMatch[1] || numberedIndex) });
      numberedIndex += 1;
      return;
    }

    if (trimmed.startsWith('>')) {
      blocks.push({ type: 'quote', text: trimmed.replace(/^>\s?/, '') });
      return;
    }

    blocks.push({ type: 'paragraph', text: trimmed });
  });

  if (inCodeBlock) {
    flushCode();
  }

  return blocks;
};

export const MarkdownStudio: React.FC<MarkdownStudioProps> = ({ onBack }) => {
  const [markdown, setMarkdown] = useState(sampleMarkdown);
  const [taskState, setTaskState] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');

  const blocks = useMemo(() => parseMarkdown(markdown), [markdown]);

  const visibleBlocks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return blocks;
    }

    return blocks.filter((block) => {
      if (block.type === 'heading' || block.type === 'paragraph' || block.type === 'bullet' || block.type === 'quote' || block.type === 'code' || block.type === 'task' || block.type === 'numbered') {
        return block.text.toLowerCase().includes(normalized);
      }
      return true;
    });
  }, [blocks, query]);

  const tasks = blocks.filter((block): block is Extract<Block, { type: 'task' }> => block.type === 'task');
  const completed = tasks.filter((task) => taskState[task.id] ?? task.checked).length;
  const progress = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setMarkdown(text);
    setTaskState({});
    event.target.value = '';
  };

  return (
    <div className="h-screen bg-background-dark text-[#efe9d2] flex flex-col">
      <header className="px-4 py-3 border-b border-[#403833] bg-[#1c1916]/90 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-display text-sutra-yellow">Markdown 交互页面生成器</h1>
            <p className="text-xs text-[#b8a98e]">上传本地 .md 文件，即时生成可交互 UI（任务勾选 / 搜索过滤 / 结构化阅读）</p>
          </div>
          <button
            onClick={onBack}
            className="rounded-lg border border-[#5a4e43] px-3 py-2 text-sm text-[#ddcfad] hover:bg-[#2a2521]"
          >
            返回原应用
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[420px,1fr] flex-1 overflow-hidden">
        <aside className="border-r border-[#3a322d] p-4 space-y-4 overflow-auto no-scrollbar">
          <div>
            <label className="block mb-2 text-sm text-[#d7c8a8]">加载 Markdown 文件</label>
            <input type="file" accept=".md,.markdown,text/markdown" onChange={handleFileUpload} className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#3b332c] file:px-3 file:py-2 file:text-[#efe1c0]" />
          </div>

          <div>
            <label className="block mb-2 text-sm text-[#d7c8a8]">搜索内容</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入关键词..."
              className="w-full rounded-lg border border-[#5a4e43] bg-[#26211d] px-3 py-2 text-sm"
            />
          </div>

          <div className="rounded-xl border border-[#4d4137] bg-[#221d19] p-3">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span>任务进度</span>
              <span className="font-semibold text-sutra-yellow">{completed}/{tasks.length}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#3a322d]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#b58a4a] to-sutra-yellow" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm text-[#d7c8a8]">Markdown 源码（可直接编辑）</label>
            <textarea
              value={markdown}
              onChange={(e) => {
                setMarkdown(e.target.value);
                setTaskState({});
              }}
              className="w-full min-h-[280px] rounded-xl border border-[#4f4439] bg-[#211c18] p-3 text-sm font-mono leading-relaxed"
            />
          </div>
        </aside>

        <main className="p-5 overflow-auto no-scrollbar">
          <div className="mx-auto max-w-3xl rounded-2xl border border-[#3f352f] bg-[#231e1a] p-5 shadow-xl space-y-4">
            {visibleBlocks.length === 0 && (
              <p className="text-sm text-[#b4a588]">没有匹配内容，试试调整关键词。</p>
            )}

            {visibleBlocks.map((block, idx) => {
              if (block.type === 'heading') {
                const sizeClass = block.level === 1 ? 'text-3xl' : block.level === 2 ? 'text-2xl' : 'text-xl';
                return (
                  <h2 key={idx} className={`${sizeClass} font-display text-sutra-yellow mt-4 first:mt-0`}>
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'paragraph') {
                return <p key={idx} className="text-sm leading-7 text-[#e8dcc0]">{block.text}</p>;
              }

              if (block.type === 'task') {
                const checked = taskState[block.id] ?? block.checked;
                return (
                  <label key={block.id} className="flex items-center gap-3 rounded-lg border border-[#4d4137] bg-[#2a241f] px-3 py-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => setTaskState(prev => ({ ...prev, [block.id]: !checked }))}
                      className="h-4 w-4 rounded border-[#857259] bg-transparent text-gold focus:ring-gold"
                    />
                    <span className={checked ? 'line-through text-[#b39f7b]' : 'text-[#efe1c2]'}>{block.text}</span>
                  </label>
                );
              }

              if (block.type === 'bullet') {
                return <p key={idx} className="pl-5 relative text-sm text-[#e4d8bb]"><span className="absolute left-0">•</span>{block.text}</p>;
              }

              if (block.type === 'numbered') {
                return <p key={idx} className="pl-7 relative text-sm text-[#e4d8bb]"><span className="absolute left-0">{block.order}.</span>{block.text}</p>;
              }

              if (block.type === 'quote') {
                return <blockquote key={idx} className="border-l-4 border-gold/50 bg-[#2a231d] px-4 py-2 text-sm italic text-[#d8c39e]">{block.text}</blockquote>;
              }

              return (
                <pre key={idx} className="overflow-auto rounded-lg border border-[#4d4137] bg-[#181411] p-3 text-xs text-[#dfcfac]">
                  <code>{block.text}</code>
                </pre>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};
