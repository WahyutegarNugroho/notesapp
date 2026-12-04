import sanitizeHtml from 'sanitize-html';

const ALLOWED_HTML_TAGS = [
  'p',
  'br',
  'hr',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'strong',
  'b',
  'em',
  'i',
  's',
  'del',
  'u',
  'code',
  'pre',
  'blockquote',
  'ul',
  'ol',
  'li',
  'a',
  'img',
  'span',
  'div',
  'label',
  'input',
];

/**
 * Sanitizes rich-text HTML produced by Tiptap while stripping scripts,
 * event handlers, unsafe protocols, and disallowed interactive elements.
 */
export function sanitizeNoteHtml(dirtyHtml: string): string {
  if (!dirtyHtml) return '';

  return sanitizeHtml(dirtyHtml, {
    allowedTags: ALLOWED_HTML_TAGS,
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'class'],
      ul: ['data-type', 'class'],
      li: ['data-type', 'data-checked', 'class'],
      div: ['class'],
      span: ['data-type', 'data-id', 'data-label', 'class'],
      input: ['type', 'checked', 'disabled'],
      code: ['class'],
      pre: ['class'],
    },
    allowedSchemes: ['http', 'https'],
    allowedSchemesByTag: {
      a: ['http', 'https', 'mailto'],
      img: ['http', 'https'],
    },
    allowProtocolRelative: false,
    exclusiveFilter: (frame) => {
      if (frame.tag === 'input' && frame.attribs.type !== 'checkbox') {
        return true;
      }
      return false;
    },
    transformTags: {
      a: (tagName, attribs) => {
        const safeAttribs: Record<string, string> = {};
        if (attribs.href) safeAttribs.href = attribs.href;
        if (attribs.target === '_blank') {
          safeAttribs.target = '_blank';
          safeAttribs.rel = 'noopener noreferrer';
        }
        return { tagName, attribs: safeAttribs };
      },
      input: (tagName, attribs) => {
        const safeAttribs: Record<string, string> = { type: 'checkbox' };
        if (attribs.checked !== undefined) safeAttribs.checked = attribs.checked;
        if (attribs.disabled !== undefined) safeAttribs.disabled = attribs.disabled;
        return { tagName, attribs: safeAttribs };
      },
    },
  });
}

/**
 * Verifies that an attachment URL uses HTTPS and points to the configured
 * Supabase Storage attachments bucket (when NEXT_PUBLIC_SUPABASE_URL is set).
 */
export function isAllowedAttachmentStorageUrl(urlStr: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(urlStr);
  } catch {
    return false;
  }

  const supabaseBase = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (supabaseBase) {
    let expected: URL;
    try {
      expected = new URL(supabaseBase);
    } catch {
      return false;
    }

    const allowedProtocol = expected.protocol === 'http:' ? ['http:', 'https:'] : ['https:'];
    if (!allowedProtocol.includes(parsed.protocol)) {
      return false;
    }

    if (parsed.hostname !== expected.hostname) {
      return false;
    }

    if (
      !parsed.pathname.startsWith('/storage/v1/object/public/attachments/') ||
      parsed.pathname.includes('..')
    ) {
      return false;
    }

    return true;
  }

  return parsed.protocol === 'https:';
}
