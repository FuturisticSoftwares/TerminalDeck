#!/usr/bin/env node
/**
 * FuturisticSoftwares // TerminalDeck Core Runtime
 * Repo: https://github.com/FuturisticSoftwares/TerminalDeck
 */

import os from 'node:os';
import process from 'node:process';

export function collectTelemetry() {
  const cpus = os.cpus() || [];
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = Math.max(0, totalMem - freeMem);
  const netMap = os.networkInterfaces() || {};
  const interfaces = [];

  Object.keys(netMap).forEach((name) => {
    (netMap[name] || []).forEach((item) => {
      if (item && item.family === 'IPv4') {
        interfaces.push({
          name,
          address: item.address,
          netmask: item.netmask,
          mac: item.mac,
          internal: Boolean(item.internal)
        });
      }
    });
  });

  return {
    product: 'TerminalDeck',
    repo: 'https://github.com/FuturisticSoftwares/TerminalDeck',
    timestamp: new Date().toISOString(),
    hostname: os.hostname(),
    platform: process.platform,
    osRelease: os.release(),
    arch: os.arch(),
    nodeVersion: process.version,
    uptimeSec: Math.floor(os.uptime()),
    cpuModel: cpus[0]?.model || 'Multi-Core CPU',
    cpuCores: cpus.length,
    memTotalGb: Number((totalMem / 1073741824).toFixed(2)),
    memUsedGb: Number((usedMem / 1073741824).toFixed(2)),
    memUsedPct: totalMem ? Math.round((usedMem / totalMem) * 100) : 0,
    interfaces
  };
}

const cmd = String(process.argv[2] || 'sysinfo').toLowerCase();
const snap = collectTelemetry();

if (cmd === 'net') {
  console.log(JSON.stringify({ hostname: snap.hostname, interfaces: snap.interfaces }, null, 2));
} else if (cmd === 'json') {
  console.log(JSON.stringify(snap, null, 2));
} else {
  console.log('==========================================================');
  console.log('  FUTURISTIC SOFTWARES // TERMINALDECK CORE CLI v1.0.0');
  console.log('==========================================================');
  console.log(`  HOST      : ${snap.hostname} (${snap.platform} ${snap.arch})`);
  console.log(`  CPU       : ${snap.cpuModel} (${snap.cpuCores} cores)`);
  console.log(`  MEMORY    : ${snap.memUsedGb} / ${snap.memTotalGb} GB (${snap.memUsedPct}%)`);
  console.log(`  RUNTIME   : Node ${snap.nodeVersion}`);
  console.log(`  NICS      : ${snap.interfaces.filter((n) => !n.internal).map((n) => `${n.name}=${n.address}`).join(', ') || '127.0.0.1'}`);
  console.log('==========================================================');
}
