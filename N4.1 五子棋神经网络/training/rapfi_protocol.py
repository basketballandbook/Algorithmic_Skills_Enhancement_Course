"""Rapfi 2025 的 Piskvork 协议封装，用于逐局面 BOARD 查询。"""
import re
import subprocess
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ENGINE_DIR = ROOT / 'engines' / 'rapfi_gomocup' / 'rapfi25'
COORD = re.compile(r'^(\d+),(\d+)$')


class RapfiBoard:
    def __init__(self, turn_ms=100, exe='pbrain-rapfi_avx2.exe'):
        self.turn_ms = turn_ms
        self.p = subprocess.Popen(
            [str(ENGINE_DIR / exe)], cwd=str(ENGINE_DIR),
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
            text=True, encoding='utf-8', errors='replace', bufsize=1)
        self.send('START 15')
        self._read_ok()
        self.send('INFO RULE 0')
        self.send(f'INFO TIMEOUT_TURN {turn_ms}')
        self.send('INFO TIMEOUT_MATCH 3600000')
        self.send('INFO MAX_DEPTH 99')

    def send(self, cmd):
        self.p.stdin.write(cmd + '\n')
        self.p.stdin.flush()

    def _read_ok(self):
        while True:
            line = self.p.stdout.readline()
            if not line:
                raise RuntimeError('Rapfi closed')
            s = line.strip()
            if s.upper() == 'OK':
                return
            if s.upper().startswith('ERROR'):
                raise RuntimeError(s)

    def query(self, history):
        """history: [(r, c, player), ...]，返回 Rapfi 在当前局面的最佳落点。"""
        self.send('BOARD')
        for r, c, p in history:
            self.send(f'{r},{c},{p}')
        self.send('DONE')
        while True:
            line = self.p.stdout.readline()
            if not line:
                raise RuntimeError('Rapfi closed')
            s = line.strip()
            m = COORD.match(s)
            if m:
                return int(m.group(1)), int(m.group(2))
            if s.upper().startswith('ERROR'):
                raise RuntimeError('Rapfi error: ' + s)

    def close(self):
        try:
            self.send('END')
        except Exception:
            pass
        try:
            self.p.terminate()
        except Exception:
            pass
