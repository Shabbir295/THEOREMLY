
import 'dotenv/config';

import { PrismaClient } from '@prisma/client';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import {
  parseTheoremText
} from '../src/services/theoremParser.js';

const prisma = new PrismaClient();

const sourcePath = fileURLToPath(
  new URL('../../data/source/theorem.txt', import.meta.url)
);

async function main() {
  console.log('\n========== MathBook AI Import ==========\n');

  // 1. Read source file
  console.log('Reading theorem.txt...');

  const content = await readFile(sourcePath, 'utf8');

  // 2. Parse entries
  const entries = parseTheoremText(content);

  if (!entries.length) {
    throw new Error(
      'No entries found. Check theorem.txt format.'
    );
  }

  console.log(`Found ${entries.length} entries.\n`);

  let created = 0;
  let updated = 0;
  let failed = 0;

  // 3. Import entries
  for (const entry of entries) {
    try {
      const sourceKey = createHash('sha256')
        .update(
          `${entry.chapterNumber}|${entry.theoremLabel}|${entry.sourceText}`
        )
        .digest('hex');

      const record = {
        ...entry,
        sourceKey
      };

      // sourceKey is NOT unique
      const existing = await prisma.theorem.findFirst({
        where: {
          sourceKey
        },
        orderBy: {
          id: 'asc'
        }
      });

      if (existing) {
        await prisma.theorem.update({
          where: {
            id: existing.id
          },
          data: record
        });

        updated++;
      } else {
        await prisma.theorem.create({
          data: record
        });

        created++;
      }
    } catch (error) {
      failed++;

      console.error(
        `Failed: ${entry.theoremLabel}`,
        error.message
      );
    }
  }

  // 4. Database summary
  const total = await prisma.theorem.count();

  console.log('\n========== Import Summary ==========');
  console.log(`Parsed entries: ${entries.length}`);
  console.log(`Created: ${created}`);
  console.log(`Updated: ${updated}`);
  console.log(`Failed: ${failed}`);
  console.log(`Database total: ${total}`);
  console.log('====================================\n');

  if (failed > 0) {
    throw new Error(
      `${failed} entries could not be imported.`
    );
  }

  console.log('MathBook AI import completed successfully!');
}

main()
  .catch(error => {
    console.error('\nImport failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
