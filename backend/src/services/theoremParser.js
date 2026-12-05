const CHAPTER_REGEX = /^Chapter\s+(\d+)\s*:\s*(.+?)\s*$/i;
const ENTRY_REGEX = /^Theorem\s+(.+)$/i;
const PAGE_REGEX = /^Page\s*No\s*:?\s*(.*?)\s*$/i;

export function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getEntryType(label) {
  if (/\bexample\b/i.test(label)) return 'EXAMPLE';
  if (/\bcase\b/i.test(label)) return 'CASE';
  return 'THEOREM';
}

function extractPageNumber(lines) {
  for (const line of lines) {
    const match = line.trim().match(PAGE_REGEX);
    if (match && match[1]) return match[1].trim();
  }

  return null;
}

function extractAlternatives(lines) {
  const alternatives = [];
  let current = [];

  for (const line of lines) {
    if (/^\s*OR\s*$/i.test(line)) {
      const value = current.join('\n').trim();

      if (value) alternatives.push(value);
      current = [];
    } else {
      current.push(line);
    }
  }

  const lastValue = current.join('\n').trim();
  if (lastValue) alternatives.push(lastValue);

  return alternatives;
}

function cleanStatement(lines) {
  return lines
    .filter(line => {
      const value = line.trim();

      if (!value) return true;

      if (ENTRY_REGEX.test(value)) return false;
      if (PAGE_REGEX.test(value)) return false;

      // Statement heading remove karo
      if (/^statement\s*:\s*$/i.test(value)) return false;

      // Proof outline remove karo
      if (/^we shall prove (the )?theorem\s*:?\s*$/i.test(value)) {
        return false;
      }

      if (/^\d+\s*[-.)]\s*for\s+/i.test(value)) {
        return false;
      }

      return true;
    })
    .join('\n')
    .trim();
}

export function parseTheoremText(content) {
  const lines = String(content || '')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .split('\n');

  const entries = [];

  let currentChapter = null;
  let currentEntry = null;

  function saveEntry() {
    if (!currentEntry || !currentChapter) return;

    const cleanedText = cleanStatement(
      currentEntry.statementLines
    );

    const alternatives = extractAlternatives(
      cleanedText.split('\n')
    );

    const statement = alternatives.shift() || '';

    const sourceText = currentEntry.sourceLines
      .join('\n')
      .trim();

    const normalizedText = normalizeText([
      currentEntry.theoremLabel,
      currentChapter.chapterName,
      statement,
      ...alternatives
    ].join(' '));

    entries.push({
      chapterNumber: currentChapter.chapterNumber,
      chapterName: currentChapter.chapterName,
      theoremLabel: currentEntry.theoremLabel,
      entryType: getEntryType(currentEntry.theoremLabel),
      statement,
      alternativeStatements: alternatives,
      pageNumber: extractPageNumber(currentEntry.sourceLines),
      sourceText,
      normalizedText
    });

    currentEntry = null;
  }

  for (const line of lines) {
    const chapterMatch = line.trim().match(CHAPTER_REGEX);

    if (chapterMatch) {
      saveEntry();

      currentChapter = {
        chapterNumber: Number(chapterMatch[1]),
        chapterName: chapterMatch[2].trim()
      };

      continue;
    }

    const entryMatch = line.trim().match(ENTRY_REGEX);

    if (entryMatch && currentChapter) {
      saveEntry();

      currentEntry = {
        theoremLabel: line.trim(),
        statementLines: [],
        sourceLines: [line]
      };

      continue;
    }

    if (currentEntry) {
      currentEntry.sourceLines.push(line);

      if (!PAGE_REGEX.test(line.trim())) {
        currentEntry.statementLines.push(line);
      }
    }
  }

  saveEntry();

  return entries;
}