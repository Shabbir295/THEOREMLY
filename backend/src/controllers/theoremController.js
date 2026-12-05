
import prisma from '../config/prisma.js';

const ALLOWED_TYPES = ['THEOREM', 'EXAMPLE', 'CASE'];

// Normalize text: ignore punctuation, capitalization and extra spaces
function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Calculate relevance score for suggestions only
function calculateScore(query, item) {
  const queryWords = [
    ...new Set(
      normalizeText(query)
        .split(' ')
        .filter(word => word.length > 1)
    )
  ];

  if (!queryWords.length) {
    return {
      score: 0,
      coverage: 0,
      matchedWords: 0,
      totalWords: 0
    };
  }

  // Search only actual theorem content and alternatives
  const fields = [
    item.statement,
    ...(item.alternativeStatements || [])
  ];

  const searchableText = normalizeText(fields.join(' '));

  const searchableWords = new Set(
    searchableText.split(' ').filter(Boolean)
  );

  let score = 0;
  let matchedWords = 0;

  for (const word of queryWords) {
    if (searchableWords.has(word)) {
      matchedWords++;
      score += 10;
    } else if (
      word.length >= 5 &&
      [...searchableWords].some(candidate =>
        candidate.startsWith(word) ||
        word.startsWith(candidate)
      )
    ) {
      matchedWords++;
      score += 5;
    }
  }

  const coverage = matchedWords / queryWords.length;

  // Reward matching complete phrases
  const normalizedQuery = normalizeText(query);

  if (searchableText.includes(normalizedQuery)) {
    score += 100;
  }

  score += coverage * 100;

  return {
    score,
    coverage,
    matchedWords,
    totalWords: queryWords.length
  };
}

// Format result without changing original database content
function formatResult(item, matchPercentage) {
  return {
    id: item.id,
    chapterNumber: item.chapterNumber,
    chapterName: item.chapterName,
    theoremLabel: item.theoremLabel,
    entryType: item.entryType,
    statement: item.statement,
    alternativeStatements: item.alternativeStatements,
    pageNumber: item.pageNumber,
    matchPercentage
  };
}

export async function searchTheorems(req, res) {
  try {
    const query = String(req.query.q || '').trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required.'
      });
    }

    if (query.length > 2000) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be 2000 characters or less.'
      });
    }

    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid theorem statement.'
      });
    }

    // Optional chapter filter
    const where = {};

    if (req.query.chapter !== undefined) {
      const chapter = Number(req.query.chapter);

      if (!Number.isInteger(chapter)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid chapter number.'
        });
      }

      where.chapterNumber = chapter;
    }

    // Optional entry type filter
    if (req.query.type !== undefined) {
      const type = String(req.query.type).toUpperCase();

      if (!ALLOWED_TYPES.includes(type)) {
        return res.status(400).json({
          success: false,
          message: 'Type must be THEOREM, EXAMPLE, or CASE.'
        });
      }

      where.entryType = type;
    }

    // Fetch database entries
    const entries = await prisma.theorem.findMany({
      where,
      orderBy: [
        { chapterNumber: 'asc' },
        { id: 'asc' }
      ],
      select: {
        id: true,
        chapterNumber: true,
        chapterName: true,
        theoremLabel: true,
        entryType: true,
        statement: true,
        alternativeStatements: true,
        sourceText: true,
        normalizedText: true,
        pageNumber: true
      }
    });

    // STEP 1: Check ORIGINAL theorem statements first
    const originalMatch = entries.find(item =>
      normalizeText(item.statement) === normalizedQuery
    );

    if (originalMatch) {
      return res.json({
        success: true,
        query,
        matchType: 'exact',
        total: 1,
        results: [
          formatResult(originalMatch, 100)
        ]
      });
    }

    // STEP 2: Check alternative statements separately
    const alternativeMatch = entries.find(item =>
      (item.alternativeStatements || []).some(
        alternative =>
          normalizeText(alternative) === normalizedQuery
      )
    );

    if (alternativeMatch) {
      return res.json({
        success: true,
        query,
        matchType: 'exact',
        total: 1,
        results: [
          formatResult(alternativeMatch, 100)
        ]
      });
    }

    // STEP 3: No exact match.
    // Only now calculate suggestions.
    const rankedResults = entries
      .map(item => ({
        item,
        ...calculateScore(query, item)
      }))
      .filter(result => {
        if (result.totalWords === 0) return false;

        if (result.totalWords === 1) {
          return result.matchedWords === 1;
        }

        return (
          result.matchedWords >= 2 &&
          result.coverage >= 0.35
        );
      })
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }

        return (
          a.item.chapterNumber - b.item.chapterNumber ||
          a.item.id - b.item.id
        );
      });

    // Limit suggestions
    const requestedLimit = Number(req.query.limit || 20);

    const limit = Number.isInteger(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 50)
      : 20;

    const results = rankedResults
      .slice(0, limit)
      .map(result =>
        formatResult(
          result.item,
          Math.round(result.coverage * 100)
        )
      );

    return res.json({
      success: true,
      query,
      matchType: 'suggestions',
      total: results.length,
      results
    });

  } catch (error) {
    console.error('Theorem search error:', error);

    return res.status(500).json({
      success: false,
      message: 'Something went wrong while searching theorems.'
    });
  }
}
