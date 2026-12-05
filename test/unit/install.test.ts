import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and SOUNDCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds soundcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\SoundCraft\\soundcraft-cli.exe').cli).toBe('C:\\Program Files\\SoundCraft\\soundcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\SoundCraft\\soundcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\SoundCraft\\soundcraft-cli.exe');
  });
  it('takes SOUNDCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\SoundCraft\\soundcraft-cli.exe';
    expect(win(cli, { SOUNDCRAFT_DIR: 'D:\\Tools\\SoundCraft' }).cli).toBe(cli);
  });
  it('still takes SOUNDCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\SoundCraft\\soundcraft-cli.exe';
    expect(win(cli, { SOUNDCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ SOUNDCRAFT_DIR: '/Applications/SoundCraft.app' }, (p) => p === '/Applications/SoundCraft.app/Contents/MacOS/soundcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/SoundCraft.app/Contents/MacOS/soundcraft-cli');
  });
});
