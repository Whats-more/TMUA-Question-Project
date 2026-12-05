import { Fragment, ReactNode, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function tokenizeMath(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }
    if (match[1] !== undefined) {
      segments.push({ type: 'display', content: match[1] });
    } else if (match[2] !== undefined) {
      segments.push({ type: 'inline', content: match[2] });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Safely renders light inline formatting (**bold**, *italic*) inside prose
 * segments without touching LaTeX math or using raw HTML.
 */
function renderInlineProse(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /\*\*([^*\n]+?)\*\*|\*([^*\n]+?)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[1] !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-slate-900">
          {match[1]}
        </strong>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic text-slate-600">
          {match[2]}
        </em>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

interface ParsedBlock {
  type: 'display' | 'quote' | 'paragraph';
  content: string;
}

/**
 * Splits multi-line text into structural blocks while keeping multi-line
 * $$...$$ display equations intact.
 */
function splitIntoBlocks(input: string): ParsedBlock[] {
  const mathProtected = tokenizeMath(input);
  const blocks: ParsedBlock[] = [];
  let buffer = '';

  const flushBuffer = () => {
    const trimmed = buffer.trim();
    if (!trimmed) {
      buffer = '';
      return;
    }
    const paragraphs = trimmed.split(/\n{2,}/);
    for (const para of paragraphs) {
      const p = para.trim();
      if (!p) continue;
      if (p.startsWith('> ')) {
        blocks.push({
          type: 'quote',
          content: p.replace(/^>\s?/gm, ''),
        });
      } else {
        blocks.push({ type: 'paragraph', content: p });
      }
    }
    buffer = '';
  };

  for (const seg of mathProtected) {
    if (seg.type === 'display') {
      flushBuffer();
      blocks.push({ type: 'display', content: seg.content });
    } else if (seg.type === 'inline') {
      buffer += `$${seg.content}$`;
    } else {
      buffer += seg.content;
    }
  }
  flushBuffer();

  return blocks;
}

function renderInlineSegments(input: string, keyPrefix: string): ReactNode {
  const lines = input.split('\n');
  return lines.map((line, lineIdx) => {
    const segs = tokenizeMath(line);
    return (
      <Fragment key={`${keyPrefix}-l-${lineIdx}`}>
        {lineIdx > 0 && <br />}
        {segs.map((seg, segIdx) => {
          if (seg.type === 'text') {
            return (
              <Fragment key={`${keyPrefix}-t-${lineIdx}-${segIdx}`}>
                {renderInlineProse(seg.content, `${keyPrefix}-${lineIdx}-${segIdx}`)}
              </Fragment>
            );
          }
          try {
            const html = katex.renderToString(seg.content, {
              displayMode: seg.type === 'display',
              throwOnError: false,
              strict: 'ignore',
            });
            return (
              <span
                key={`${keyPrefix}-m-${lineIdx}-${segIdx}`}
                className={seg.type === 'display' ? 'block my-2 overflow-x-auto' : 'inline-block align-baseline'}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={`${keyPrefix}-e-${lineIdx}-${segIdx}`}>{seg.content}</span>;
          }
        })}
      </Fragment>
    );
  });
}

export function MathText({ text, className }: MathTextProps) {
  const isMultiline = text.includes('\n') || text.includes('$$');

  const content = useMemo(() => {
    if (!isMultiline) {
      return renderInlineSegments(text, 's');
    }

    const blocks = splitIntoBlocks(text);
    return blocks.map((block, bIdx) => {
      if (block.type === 'display') {
        try {
          const html = katex.renderToString(block.content, {
            displayMode: true,
            throwOnError: false,
            strict: 'ignore',
          });
          return (
            <span
              key={`b-${bIdx}`}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return (
            <span key={`b-${bIdx}`} className="block my-2">
              {block.content}
            </span>
          );
        }
      }

      if (block.type === 'quote') {
        return (
          <span
            key={`b-${bIdx}`}
            className="block my-2 pl-3 py-1.5 border-l-2 border-slate-300 bg-slate-50/80 text-slate-700 rounded-r"
          >
            {renderInlineSegments(block.content, `q-${bIdx}`)}
          </span>
        );
      }

      return (
        <span key={`b-${bIdx}`} className={bIdx > 0 ? 'block mt-2' : 'block'}>
          {renderInlineSegments(block.content, `p-${bIdx}`)}
        </span>
      );
    });
  }, [text, isMultiline]);

  return <span className={className}>{content}</span>;
}
