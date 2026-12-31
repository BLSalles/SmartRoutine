#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import argparse, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import synth as S

C = S.load_cues(); G = S.grid(C); EV = C['events']; DUR = C['duration']
LV = {'music': -3.0, 'pop': -7.0, 'whoosh': -14.0, 'riser': -19.0, 'logo': 0.0}

def score(mx):
    logo_t = EV['logo_in']
    S.groove(mx, G, 0.0, DUR, chords=('C', 'F'), level=LV['music'], kick_skip=[logo_t])
    for i, w in enumerate(C['words']):
        t = w['at']; d = 0.22
        if t - d > 0:
            mx.add('sfx', S.whoosh(d - 0.02, 900, 4200, f'w{i}', peak_at=0.9, a_pow=1.6, d_pow=0.6), t - d, LV['whoosh'], 0.0)
        mx.hit('sfx', S.pop(S.nf('G5'), f'pop{i}', tau=0.05, glide=0.6), t, f'words[{i}] pop', (500, 3000),
               gain_db=LV['pop'], send={'room': 0.15}, duck=(4.0, 0.01, 0.06, 0.15))
    for name, note in (('gancho_chips', 'C6'), ('mapear_lines', 'E6'), ('padrao_cards', 'G6'), ('carimbos', 'C7'), ('barras', 'A6')):
        for i, t in enumerate(EV[name]):
            mx.hit('sfx', S.pop(S.nf(note), f'{name}{i}', tau=0.04, glide=0.5), t, f'{name}[{i}]', (500, 4000),
                   gain_db=LV['pop'] - 3, send={'room': 0.15}, duck=(2.0, 0.01, 0.05, 0.12))
    r0 = max(0.0, logo_t - 1.0)
    mx.add('trans', S.riser(logo_t - 0.06 - r0, 'riser'), r0, LV['riser'], 0.0, {'hall': 0.15})
    S.logo_hit(mx, logo_t, 'logo', big=True, gain_db=LV['logo'])
    mx.duck.append((logo_t - 0.08, 9.0, 0.12, 0.07, 0.01))
    mx.duck.append((logo_t, 6.0, 0.01, 0.4, 0.6))
    mx.add('music', S.stab(S.MAJOR_CHORD, 1.6, 'logostab', tau_a=0.7), logo_t, -12.0, 0.0, {'hall': 0.3})

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--quick', action='store_true'); a = ap.parse_args()
    mx = S.Mixer(DUR); score(mx)
    total, stems = S.mixdown(mx, fade_out=(DUR - 0.5, DUR))
    res = S.finish(mx, total, stems, C, quick=a.quick)
    if not a.quick and not res['ok']: sys.exit(1)

if __name__ == '__main__':
    main()
