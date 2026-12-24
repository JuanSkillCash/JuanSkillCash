#!/usr/bin/env python3
"""Letras de Poppins ExtraBold como trazos para darles volumen en las escenas 3D de Aliados. Escribe letras.js. Uso: python3 scripts/aliados3d/letras.py"""
import json, os
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
AQUI = os.path.dirname(os.path.abspath(__file__))
f = TTFont(os.path.join(AQUI, '../../assets/fonts/Poppins-ExtraBold.ttf')); gs, cm, em = f.getGlyphSet(), f.getBestCmap(), f['head'].unitsPerEm
out = {}
for ch in '0123456789%ABCDEGHIKLMNOPRSTUX$':
    pen = DecomposingRecordingPen(gs); g = gs[cm[ord(ch)]]; g.draw(pen); d = []
    for op, pts in pen.value:
        if op == 'moveTo': d.append(['M', *pts[0]])
        elif op == 'lineTo': d.append(['L', *pts[0]])
        elif op == 'qCurveTo':  # puntos de control seguidos: el punto del medio esta implicito
            ct, fin = list(pts[:-1]), pts[-1]
            for i, c in enumerate(ct):
                q = fin if i == len(ct) - 1 else ((c[0] + ct[i + 1][0]) / 2, (c[1] + ct[i + 1][1]) / 2)
                d.append(['Q', *c, *q])
        elif op == 'curveTo': d.append(['C', *[v for p in pts for v in p]])
    out[ch] = [round(g.width / em, 3), ''.join(c[0] + ' '.join(str(round(v / em, 3)) for v in c[1:]) for c in d)]
open(os.path.join(AQUI, 'letras.js'), 'w').write('// GENERADO por letras.py (Poppins ExtraBold): [ancho, trazos] de cada letra, 1 = alto del cuerpo\nexport default ' + json.dumps(out, separators=(',', ':')) + ';\n')
