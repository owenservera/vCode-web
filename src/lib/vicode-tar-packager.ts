/**
 * Vicode Tar Packager
 *
 * Creates downloadable .tar.gz packages from the vicode source repository
 * containing only the files relevant to a user's project needs.
 */

import { execSync } from 'child_process';
import { join } from 'path';
import { existsSync, mkdirSync, writeFileSync, statSync } from 'fs';
import { randomUUID } from 'crypto';

const VICODE_REPO_PATH = '/home/z/my-project/vicode-repo';
const PACKAGES_DIR = '/home/z/my-project/.vicode-packages';

export interface PackageResult {
  packageId: string;
  tarPath: string;
  fileCount: number;
  sizeKB: number;
  skippedFiles: number;
}

/**
 * Creates a .tar.gz package from the vicode repository containing the specified files.
 * Files are placed under a `vicode-src/` directory in the archive.
 *
 * @param relativePaths - Array of file paths relative to vicode-repo/src/
 * @returns Package metadata including ID, path, file count, and size
 */
export function createVicodePackage(relativePaths: string[]): PackageResult {
  // Ensure output directory exists
  mkdirSync(PACKAGES_DIR, { recursive: true });

  const packageId = randomUUID().slice(0, 8);
  const tarPath = join(PACKAGES_DIR, `vicode-${packageId}.tar.gz`);

  // Validate files exist and collect existing ones
  const validFiles: string[] = [];
  let skippedFiles = 0;

  for (const relPath of relativePaths) {
    const fullPath = join(VICODE_REPO_PATH, 'src', relPath);
    if (existsSync(fullPath)) {
      validFiles.push(relPath);
    } else {
      skippedFiles++;
    }
  }

  // If no valid files, create an empty marker
  if (validFiles.length === 0) {
    writeFileSync(tarPath, '');
    return {
      packageId,
      tarPath,
      fileCount: 0,
      sizeKB: 0,
      skippedFiles,
    };
  }

  // Write file list to temp file (each line prefixed with src/)
  const listPath = join(PACKAGES_DIR, `files-${packageId}.txt`);
  const fileList = validFiles.map(f => `src/${f}`).join('\n');
  writeFileSync(listPath, fileList);

  try {
    // Create tar from within repo dir using the file list
    // --transform strips src/ prefix and replaces with vicode-src/
    execSync(
      `cd "${VICODE_REPO_PATH}" && tar -czf "${tarPath}" -T "${listPath}" --transform='s|^src/|vicode-src/|'`,
      { timeout: 30000 }
    );
  } catch {
    throw new Error(`Failed to create tar package for ${packageId}`);
  } finally {
    // Clean up temp file list
    try {
      if (existsSync(listPath)) {
        execSync(`rm "${listPath}"`);
      }
    } catch {
      // Ignore cleanup errors
    }
  }

  // Get file size
  const stats = statSync(tarPath);

  return {
    packageId,
    tarPath,
    fileCount: validFiles.length,
    sizeKB: Math.round(stats.size / 1024),
    skippedFiles,
  };
}

/**
 * Gets the path to a previously created package.
 *
 * @param packageId - The package ID returned by createVicodePackage
 * @returns Absolute path to the tar file, or null if not found
 */
export function getPackagePath(packageId: string): string | null {
  const tarPath = join(PACKAGES_DIR, `vicode-${packageId}.tar.gz`);
  return existsSync(tarPath) ? tarPath : null;
}

/**
 * Checks if a package exists.
 *
 * @param packageId - The package ID to check
 */
export function packageExists(packageId: string): boolean {
  return existsSync(join(PACKAGES_DIR, `vicode-${packageId}.tar.gz`));
}
