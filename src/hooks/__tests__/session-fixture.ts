import {
  defaultProcessInspectionProvider,
  type ProcessIdentity,
} from '../session.js';

export interface LiveProcessIdentityFixture {
  pid: number;
  platform: NodeJS.Platform;
  identity_schema_version: 2;
  process_identity: ProcessIdentity;
}

/** Build a live session fixture using the same cross-platform identity provider as production. */
export function liveProcessIdentityFixture(pid = process.pid): LiveProcessIdentityFixture {
  const platform = process.platform;
  const observation = defaultProcessInspectionProvider.observeProcess(pid, platform);
  if (observation.kind !== 'identity') {
    const runtimeHint = platform === 'darwin' || platform === 'win32'
      ? '; build omx-runtime before running session fixture tests'
      : '';
    throw new Error(
      `expected a live process identity for pid ${pid} on ${platform}, observed ${observation.kind}${runtimeHint}`,
    );
  }
  return {
    pid,
    platform,
    identity_schema_version: 2,
    process_identity: observation.identity,
  };
}
